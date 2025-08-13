import project1 from '../assets/project1.png';
import ProjectCard from "./ProjectCard.jsx";

function Projects() {
  return (
            <section
          id="projects"
          className="w-full bg-gray-900 flex flex-col flex-wrap items-center py-16 px-6 md:py-22 md:px-12"
        >
          <h1 className="text-3xl bg-gradient-to-r from-fuchsia-500 to-cyan-500 bg-clip-text text-transparent sm:text-4xl md:text-5xl font-bold text-center">Projects</h1>
          <div className="w-36 h-1 border-b-4 rounded-2xl mt-4" style={{ borderColor: "#3DC2EC" }}></div>
          <div className="flex flex-wrap justify-baseline gap-6 mt-8 max-w-7xl mx-auto">
        <ProjectCard
          img={project1}
          heading="Portfolio Website"
          paragraph="I built a responsive and modern portfolio website using React and Tailwind CSS. It showcases my projects, skills, and experience with a clean, dynamic UI."
          demoLink=""
        />
        
      </div>
    </section>
  );
}
export default Projects;