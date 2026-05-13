function Gallery({ images }) {
    const foodNames = [
        "Burger Deluxe",
        "Fresh Salad",
        "Healthy Bowl",
        "Pasta Special"
    ];

    return ( 
        <section>
            
            <h2 className="selected-foods">Selected Foods</h2>

            <div className="gallery">
                {images.map((image, index) => (
                    <div className="gallery-card" key={index}>
                        <img
                            src={image}
                            alt={`Food ${index + 1}`}
                            className="gallery-image"
                        />
                        <div className="tooltip">
                            {foodNames[index]}
                        </div>
                    </div>
                ))}
            </div>
        </section>
    )
}

export default Gallery;