
import {
  FaReact,
  FaHtml5,
  FaCss3Alt,
  FaBootstrap,
  FaGitAlt,
  FaGithub,
  FaApple,
} from "react-icons/fa";

import {
  SiRedux,
  SiJavascript,
  SiTypescript,
  SiVite,
  SiExpo,
  SiFirebase,
  SiAndroidstudio,
  SiNextdotjs,
  SiPython,
  SiDjango,
  SiPostgresql,
  SiDocker,
  SiCursor,
  SiV0,
} from "react-icons/si";

import { VscCode } from "react-icons/vsc";

const skills = [
  // Frontend Development
  { name: "React", icon: <FaReact /> },
  { name: "React Native", icon: <FaReact /> },
  { name: "Next.js", icon: <SiNextdotjs /> },
  { name: "JavaScript", icon: <SiJavascript /> },
  { name: "TypeScript", icon: <SiTypescript /> },
  { name: "Redux", icon: <SiRedux /> },
  { name: "HTML5", icon: <FaHtml5 /> },
  { name: "CSS3", icon: <FaCss3Alt /> },
  { name: "Bootstrap", icon: <FaBootstrap /> },
  { name: "Vite", icon: <SiVite /> },

  // Mobile Development
  { name: "Expo", icon: <SiExpo /> },
  { name: "Firebase", icon: <SiFirebase /> },
  { name: "Android Studio", icon: <SiAndroidstudio /> },
  { name: "Xcode", icon: <FaApple /> },

  // Backend & Database
  { name: "Python", icon: <SiPython /> },
  { name: "Django", icon: <SiDjango /> },
  { name: "PostgreSQL", icon: <SiPostgresql /> },
  { name: "Docker (Basic)", icon: <SiDocker /> },

  // AI Development Tools
  { name: "Cursor AI", icon: <SiCursor /> },
  { name: "v0.app", icon: <SiV0 /> },

  // Development Tools
  { name: "Git", icon: <FaGitAlt /> },
  { name: "GitHub", icon: <FaGithub /> },
  { name: "VS Code", icon: <VscCode /> },
];

function Skills() {
  return (
    <section className="skills-section" id="skills">
      <div className="container">
        <p className="section-tag text-center">
          TECH STACK
        </p>

        <h2 className="section-title text-center text-white">
          Technologies I Work With
        </h2>

        <div className="row g-4 mt-4">
          {skills.map((skill, index) => (
            <div
              className="col-lg-2 col-md-3 col-sm-4 col-6"
              key={index}
            >
              <div className="skill-card">
                <div className="skill-icon">
                  {skill.icon}
                </div>

                <h6>{skill.name}</h6>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
