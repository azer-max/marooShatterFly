import React, { useEffect, useState } from 'react';
import styles from './HexGrid.module.scss';

const Hexagon = ({ imageUrl, animationDelay, isVisible }) => {
  return (
    <div
      className={`${styles.hex} ${styles.animatedHex} ${isVisible ? styles.scrollVisible : ''}`}
      style={{ animationDelay }} // Set animation delay dynamically
    >
      <div className={styles.imageContainer}>
        <img src={imageUrl} alt="Hexagon content" className={styles.image} />
      </div>
    </div>
  );
};

const HexagonGallery = () => {
  const [images, setImages] = useState([]);
  const [isVisible, setIsVisible] = useState(false); // State to manage visibility for the container

  useEffect(() => {
    // Fetch JSON data
    fetch('app/assets/logos/logos.json')
      .then((response) => response.json())
      .then((data) => {
        const formattedData = data.files.map((file) => ({
          imageUrl: file.path,
        }));
        setImages(formattedData);
        setIsVisible(true); // Trigger entry animation after data is fetched
      })
      .catch((error) => console.error('Error fetching the images:', error));
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          // Add scroll-visible class to each hexagon when in view
          entry.target.classList.add(styles.scrollVisible);
          observer.unobserve(entry.target); // Stop observing after it becomes visible
        }
      });
    });

    const hexagons = document.querySelectorAll(`.${styles.animatedHex}`);
    hexagons.forEach(hexagon => observer.observe(hexagon)); // Start observing each hexagon

    return () => {
      hexagons.forEach(hexagon => observer.unobserve(hexagon)); // Clean up observer on unmount
    };
  }, [images]); // Run effect when images change

  return (
    <>
    <br />
    <br />
    <br />
    <br />
    <br />
    <div className={`${styles.container} ${isVisible ? styles.fadeIn : styles.fadeOut}`}>
      {images.map((image, index) => (
        <Hexagon
          key={index}
          imageUrl={`app/assets/logos/${image.imageUrl}`}
          animationDelay={`${index * 0.7}s`} // Set delay based on index
          isVisible={isVisible} // Pass visibility state to hexagons
        />
      ))}
    </div>
    </>

  );
};

export default HexagonGallery;
