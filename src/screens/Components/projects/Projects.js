
import { FaGithub, FaGooglePlay, FaApple } from "react-icons/fa";
import { FiExternalLink } from "react-icons/fi";

const projectsData = [
  {
    id: 1,
    title: "Infinite MLM V2",
    technologies: ["React Native", "JavaScript", "Android", "iOS"],
    description:
      "Contributed to migrating the existing native Android application to React Native, supporting cross-platform mobile application development.",
    links: [
      {
        label: "Google Play",
        url: "https://play.google.com/store/apps/details?id=com.infinitemlmv2",
        icon: <FaGooglePlay />,
      },
      {
        label: "App Store",
        url: "https://apps.apple.com/in/app/infinite-mlm-v2/id6740484192",
        icon: <FaApple />,
      },
    ],
  },

  {
    id: 2,
    title: "Deals Go – Qatar",
    technologies: ["React Native", "JavaScript", "Mobile UI"],
    description:
      "Contributed to the development of mobile application UI screens and reusable components using React Native as part of freelance work.",
    links: [
      {
        label: "Google Play",
        url: "https://play.google.com/store/apps/details?id=qa.dealsgo.app",
        icon: <FaGooglePlay />,
      },
    ],
  },

  {
    id: 3,
    title: "Android TV Applications",
    technologies: ["React Native", "Android TV", "JavaScript"],
    description:
      "Worked on Android TV application development, including TV-friendly interfaces, custom remote navigation, and application features.",
    links: [],
  },

  {
    id: 4,
    title: "Full-Stack CRM Application",
    technologies: [
      "React",
      "Python",
      "Django REST Framework",
      "PostgreSQL",
    ],
    description:
      "Ongoing team project where I lead a team of four developers, coordinate tasks, contribute to frontend and backend development, and implement CRM features and APIs.",
    links: [],
  },

  {
    id: 5,
    title: "Personal Portfolio Website",
    image: require("../../../assets/portfolio-vaseema.png"),
    technologies: ["React", "Bootstrap", "CSS"],
    description:
      "Personal portfolio showcasing professional experience, technical skills, projects, and contact information with a responsive interface.",
    links: [],
  },

{
  id: 6,
  title: "Admin Dashboard Application",
  technologies: ["React", "JavaScript", "Material UI"],
  description:
    "A React-based admin application built with Material UI, demonstrating dashboard interface development and reusable UI components.",
  links: [
    {
      label: "GitHub",
      url: "https://github.com/vaseemaayoobkhan/admin-app",
      icon: <FaGithub />,
    },
  ],
},

];

const education = [
  {
    title: "Soft Fruit Solutions",
    subtitle: "Android Development Internship",
    duration: "3 Months",
    description:
      "Learned Android development, Java, and project management while building sample Android applications.",
  },

  {
    title: "Zartek Technologies",
    subtitle: "Flutter Development Internship",
    duration: "40 Days",
    description:
      "Completed Flutter internship focusing on Dart, UI development, and cross-platform mobile applications.",
  },

  {
    title: "Self Security Using GPS",
    subtitle: "Main Academic Project",
    duration: "Android | GPS",
    description:
      "Developed a GPS-based personal safety application with emergency location sharing.",
  },

  {
    title: "Cure & Care",
    subtitle: "Hospital Management System",
    duration: "Mini Project",
    description:
      "Hospital management application for managing patients, doctors, and appointments.",
  },

  {
    title: "First Fashion",
    subtitle: "Catalogue System",
    duration: "Mini Project",
    description:
      "Fashion catalogue application for browsing and organizing products.",
  },
];

function Projects() {
  return (
    <section className="projects-section" id="projects">
      <div className="container">
        <p className="section-tag text-center">
          FEATURED PROJECTS
        </p>

        <h2 className="section-title text-center text-white">
          Some Things I've Built
        </h2>

        <div className="row mt-5">
          {projectsData.map((project) => (
            <div
              className="col-lg-4 col-md-6 mb-4"
              key={project.id}
            >
              <div className="project-card">
                {project.image && (
                  <img
                    src={project.image}
                    alt={project.title}
                    className="project-image"
                  />
                )}

                <div className="project-content">
                  <h4>{project.title}</h4>

                  <div className="tech-stack">
                    {project.technologies.map((tech, index) => (
                      <span key={index}>{tech}</span>
                    ))}
                  </div>

                  <p>{project.description}</p>

                  {project.links.length > 0 && (
                    <div className="project-buttons">
                      {project.links.map((link, index) => (
                        <a
                          key={index}
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {link.label} {link.icon}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <section className="education-section" id="education">
        <div className="container">
          <p className="section-tag text-center">
            INTERNSHIPS & ACADEMIC PROJECTS
          </p>

          <div className="row mt-5">
            {education.map((item, index) => (
              <div
                className="col-lg-4 col-md-6 mb-4"
                key={index}
              >
                <div className="education-card">
                  <h5>{item.title}</h5>
                  <h6>{item.subtitle}</h6>
                  <span>{item.duration}</span>
                  <p>{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </section>
  );
}

export default Projects;
