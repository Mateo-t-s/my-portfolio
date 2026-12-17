import ProjectCard from "../components/ProjectCard.jsx";
import projects from "../data/projects.jsx";


function Work() {
    return (
        <div>
            <h2 className="text-3xl font-bold">Work</h2>
            <div>
                {projects.map(project => (
                    <ProjectCard
                        id={project.id}
                        title={project.title}
                        date={project.date}
                        image={project.image}
                        link={project.link}
                    />
                ))}
            </div>
        </div>
    )
}

export default Work;