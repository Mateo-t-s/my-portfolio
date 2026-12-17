function ProjectCard({id, title, date, image, link}) {
    return (
        <div className="border border-4 border-gray-300 rounded-lg m-4 p-4 bg-gradient-to-l from-black to-white">
            <h1>{title}</h1>
            <p>{date}</p>
            <img src={image} className="border border-4 m-4 mx-auto w-100" />
            <a href={link} target="_blank" rel="noopener noreferrer" className="underline">
                View Project
            </a>
        </div>
    )
}

export default ProjectCard;