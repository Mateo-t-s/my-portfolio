function Food() {
    const food1 = "Classic Hot Italian Sub";
    const food2 = "Spicy Drake Maye Meatball Sub Special";
    const food3 = "Extra Long and Lengthy Italian Sub";

    return (
        <div>
            <h2>My Favorite Foods</h2>
            <ul>
                <li>{food1}</li>
                <li>{food2}</li>
                <li>{food3}</li>
                <li>franky's lunch</li>
            </ul>
        </div>
    )
}

export default Food;