# Ex05 Image Carousel
## Date:30-11-2026

## AIM
To create a Image Carousel using React 

## ALGORITHM
### STEP 1 Initial Setup:
Input: A list of images to display in the carousel.

Output: A component displaying the images with navigation controls (e.g., next/previous buttons).

### Step 2 State Management:
Use a state variable (currentIndex) to track the index of the current image displayed.

The carousel starts with the first image, so initialize currentIndex to 0.

### Step 3 Navigation Controls:
Next Image: When the "Next" button is clicked, increment currentIndex.

If currentIndex is at the end of the image list (last image), loop back to the first image using modulo:
currentIndex = (currentIndex + 1) % images.length;

Previous Image: When the "Previous" button is clicked, decrement currentIndex.

If currentIndex is at the beginning (first image), loop back to the last image:
currentIndex = (currentIndex - 1 + images.length) % images.length;

### Step 4 Displaying the Image:
The currentIndex determines which image is displayed.

Using the currentIndex, display the corresponding image from the images list.

### Step 5 Auto-Rotation:
Set an interval to automatically change the image after a set amount of time (e.g., 3 seconds).

Use setInterval to call the nextImage() function at regular intervals.

Clean up the interval when the component unmounts using clearInterval to prevent memory leaks.

## PROGRAM
app.jsx
```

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

```

app.css
```

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: Arial, sans-serif;
  background: linear-gradient(135deg, #fce4ec, #e1bee7);
}

.app {
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 30px 15px;
}

.carousel {
  width: 850px;
  max-width: 100%;
  background: white;
  padding: 30px;
  border-radius: 20px;
  text-align: center;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.15);
}

.carousel h1 {
  color: #880e4f;
  font-size: 32px;
  margin-bottom: 8px;
}

.carousel p {
  color: #777;
  margin-bottom: 25px;
}

.image-container {
  position: relative;
  width: 100%;
  height: 430px;
  overflow: hidden;
  border-radius: 15px;
}

.image-container img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: 0.4s;
}

.image-container button {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: 45px;
  height: 45px;
  border: none;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.85);
  color: #880e4f;
  font-size: 22px;
  cursor: pointer;
}

.prev {
  left: 15px;
}

.next {
  right: 15px;
}

.image-container button:hover {
  background: #880e4f;
  color: white;
}

.counter {
  position: absolute;
  bottom: 15px;
  right: 15px;
  background: rgba(0, 0, 0, 0.65);
  color: white;
  padding: 8px 15px;
  border-radius: 20px;
}

.dots {
  display: flex;
  justify-content: center;
  gap: 12px;
  margin: 22px 0;
}

.dot {
  width: 12px;
  height: 12px;
  border: none;
  border-radius: 50%;
  background: #ddd;
  cursor: pointer;
}

.dot.active {
  background: #ad1457;
  transform: scale(1.3);
}

.carousel h3 {
  color: #880e4f;
  margin-top: 15px;
}

@media (max-width: 600px) {
  .carousel {
    padding: 18px;
  }

  .image-container {
    height: 280px;
  }

  .carousel h1 {
    font-size: 25px;
  }
}

```




## OUTPUT
![alt text](<Screenshot 2026-11-30 161839.png>)


![alt text](<Screenshot 2026-11-30 161833.png>)



## RESULT
The program for creating Image Carousel using React is executed successfully.
>>>>>>> e86a304102f435b9342eb4dfc5751fbdc61874e6
