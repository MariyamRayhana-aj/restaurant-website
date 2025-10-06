function Menu() {
    const lists=[
        {name : "Arabic mandi", description : "An authentic arabic mandi made with hands of magic."},
        {name : "Chicken Alfahm", description : "A arabic style chicken alfahm in diffrent varities."},
        {name : "Shawarma", description : "Many varities of shawarma , wrapped in joy."}
    ];

    return (
        <section id="menu">
            <h2>Restaurant Menu</h2>
            {lists.map((list, index) => (
                <div key={index}>
                    <h3>{list.name}</h3>
                    <p>{list.description}</p>
                </div>
            ))}
        </section>
    );
}

export default Menu;