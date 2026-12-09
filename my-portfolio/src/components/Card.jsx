function Card() {
    const title = "Unreasonable Graduation Project"
    const description = "This is a description of an unreasonable graduation project"
    const emoji = ">:P"

    return (
        <div className="card">
            <span style={{ fontSize: "48px"}}>{emoji}</span>
            <h3>{title}</h3>
            <p>{description}</p>
        </div>
    )
}

export default Card;