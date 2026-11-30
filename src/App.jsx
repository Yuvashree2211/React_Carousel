
import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const images = [
    "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1200",
    "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=1200",
    "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1200",
    "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=1200",
    "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=1200"
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) =>
      (prev - 1 + images.length) % images.length
    );
  };

  useEffect(() => {
    const timer = setInterval(nextSlide, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="app">
      <div className="carousel">
        <h1>Image Carousel</h1>
        <p>Explore the beauty of nature</p>

        <div className="image-container">
          <img
            src={images[currentIndex]}
            alt={`Nature slide ${currentIndex + 1}`}
          />

          <button className="prev" onClick={prevSlide}>
            &#10094;
          </button>

          <button className="next" onClick={nextSlide}>
            &#10095;
          </button>

          <div className="counter">
            {currentIndex + 1} / {images.length}
          </div>
        </div>

        <div className="dots">
          {images.map((_, index) => (
            <button
              key={index}
              className={currentIndex === index ? "dot active" : "dot"}
              onClick={() => setCurrentIndex(index)}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>

        <h3>Beautiful Nature Collection</h3>
      </div>
    </div>
  );
}

export default App;
