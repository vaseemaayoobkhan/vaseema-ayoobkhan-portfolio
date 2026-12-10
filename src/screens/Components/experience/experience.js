
const experiences = [
  {
    year: "2019",
    title: "Software Developer Trainee",
    company: "Pro Aims IoT Solutions",
    description:"Assisted senior developers in developing, testing, and maintaining software components. Performed debugging and troubleshooting to identify and resolve application issues.Gained practical experience with software development workflows, version control, and team collaboration. Participated in testing activities to ensure software quality and functionality."
  },
  {
    year: "2020 - 23",
    title: "Software Developer",
    company: "Infinite Open Source Solutions LLP (iOSS)",
    description:"Developed and maintained mobile and web application features using React Native, React, and JavaScript. Contributed to Android and iOS application development. Worked on reusable UI components, REST API integrations, and application functionality. Contributed to migrating the existing native Android Infinite MLM application to React Native. Supported debugging, testing, maintenance, and product enhancements."
  },
  {
    year: "2024 - Present",
    title: "Freelance Software Developer",
    company: "Self-Employed",
    description:"Develop React Native mobile applications and Android TV applications for clients. Contribute to UI development and reusable components. Integrate APIs and implement application features based on project requirements. Work on debugging, improvements, and application maintenance.",
  },
  {
    year: "2026 - ongoing",
    title: "Full-Stack CRM Team Project",
    company: "Team Lead | Collaborative Development Project",
    description:"Lead a team of four developers in building a CRM application. Coordinate task distribution, project structure, Git branches, and code reviews. Contribute to React frontend development and Django REST Framework backend APIs. Work with PostgreSQL and authentication, registration, and lead-management functionality."  },
];

function Experience() {
  return (
    <section className="experience-section" id="experience">
      <div className="container">
        <p className="section-tag text-center">
          EXPERIENCE
        </p>
        <h2 className="section-title text-center text-white">
          My Professional Journey
        </h2>

        <div className="timeline-wrapper">

          <div className="timeline-line"></div>

          <div className="row">

            {experiences.map((item, index) => (

              <div className="col-lg-3 col-md-6 mb-4" key={index}>

                <div className="experience-card">

                  <div className="timeline-dot"></div>

                  <h6>{item.year}</h6>

                  <h5>{item.title}</h5>

                  <small>{item.company}</small>

                  <p>{item.description}</p>

                </div>

              </div>

            ))}

          </div>

        </div>

      </div>

    </section>
  );
}

export default Experience;