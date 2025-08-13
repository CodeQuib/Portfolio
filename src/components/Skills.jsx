import {
  js,
  c,
  j,
  py,
  css,
  git,
  github,
  html,
  mi,
  react,
  tw,
  vite
} from "./Icons/Icons.js";
import Skill from "./Skill.jsx";

export default function Skills() {
  const skills = [
    { title: "JavaScript", logo: js },
    { title: "C", logo: c },
    { title: "Java", logo: j },
    { title: "Python", logo: py },
    { title: "CSS", logo: css },
    { title: "Git", logo: git },
    { title: "Github", logo: github },
    { title: "HTML", logo: html },
    { title: "Material UI", logo: mi },
    { title: "React", logo: react },
    { title: "Tailwind", logo: tw },
    { title: "Vite", logo: vite }
  ];

  return (
    <section
      id="skills"
      className="w-full bg-gray-900 flex flex-col flex-wrap items-center py-16 px-6 md:py-22"
    >
      <h1 className="text-3xl bg-gradient-to-r from-fuchsia-500 to-cyan-500 bg-clip-text text-transparent sm:text-4xl md:text-5xl font-bold text-center">
        Technologies I Use
      </h1>
      <div className="w-36 h-1 border-b-4 rounded-2xl mt-4" style={{ borderColor: "#3DC2EC" }}></div>

      <div className="mt-12 w-full max-w-6xl flex flex-wrap justify-center items-center gap-4 md:gap-8">
        {skills.map((skill, idx) => (
          <Skill
            key={idx}
            title={skill.title}
            logo={skill.logo}
          />
        ))}
      </div>
    </section>
  );
}
