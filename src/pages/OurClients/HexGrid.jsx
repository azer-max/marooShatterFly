import React, { useEffect, useState } from 'react';
import styles from './HexGrid.module.scss';
import imagePaths from 'assets/logos/logos.json';

const Hexagon = ({ imageSrc, animationDelay, isVisible }) => {
  return (
    <div
      className={`${styles.hex} ${styles.animatedHex} ${isVisible ? styles.scrollVisible : ''}`}
      style={{ animationDelay }} // Set animation delay dynamically
    >
      <div className={styles.imageContainer}>
        <img src={imageSrc} alt="Hexagon content" className={styles.image} />
      </div>
    </div>
  );
};

const HexagonGallery = () => {
  const [isVisible, setIsVisible] = useState(true); // State to manage visibility for the container

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          // Add scroll-visible class to each hexagon when in view
          entry.target.classList.add(styles.scrollVisible);
          observer.unobserve(entry.target); // Stop observing after it becomes visible
        }
      });
    });

    const hexagons = document.querySelectorAll(`.${styles.animatedHex}`);
    hexagons.forEach((hexagon) => observer.observe(hexagon)); // Start observing each hexagon

    return () => {
      hexagons.forEach((hexagon) => observer.unobserve(hexagon)); // Clean up observer on unmount
    };
  }, []); // Empty dependency array to ensure it only runs once

  return (
    <>
      <br />
      <br />
      <br />
      <br />
      <br />
      <div className={`${styles.container} ${isVisible ? styles.fadeIn : styles.fadeOut}`}>
        {imagePaths.files.map((file, index) => {
       

          return (
            <Hexagon
              key={index}
              imageSrc={require(`assets/logos${file.path}`)}
              animationDelay={`${index * 0.3}s`} // Set delay based on index
              isVisible={isVisible} // Pass visibility state to hexagons
            />
          );
        })}
      </div>
    </>
  );
};

export default HexagonGallery;
