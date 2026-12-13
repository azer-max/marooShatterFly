import React, { useEffect, useState } from 'react';
import styles from './HexGrid.module.css';
import imagePaths from 'assets/logos/logos.json';

const Hexagon = ({ imageSrc, animationDelay }) => {
  return (
    <div
      className={`${styles.hex} ${styles.animatedHex}`}
      style={{ animationDelay }}
    >
      <div className={styles.imageContainer}>
        <img src={imageSrc} alt="Hexagon content" className={styles.image} />
      </div>
    </div>
  );
};

const HexagonGallery = () => {
  const [visibleHexagons, setVisibleHexagons] = useState([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = parseInt(entry.target.dataset.index, 10);
            setVisibleHexagons((prev) => [...new Set([...prev, index])]);
            observer.unobserve(entry.target); // Stop observing after it becomes visible
          }
        });
      },
      { threshold: 0.1 }
    );

    const hexagons = document.querySelectorAll(`.${styles.hexWrapper}`);
    hexagons.forEach((hex) => observer.observe(hex));

    return () => {
      hexagons.forEach((hex) => observer.unobserve(hex));
    };
  }, []);

  return (
    <div className={styles.container}>
      {imagePaths.files.map((file, index) => (
        <div
          key={index}
          data-index={index}
          className={`${styles.hexWrapper} ${
            visibleHexagons.includes(index) ? styles.scrollVisible : ''
          }`}
        >
          <Hexagon
            imageSrc={require(`assets/logos${file.path}`)}
            animationDelay={`${index * 0.3}s`}
          />
        </div>
      ))}
    </div>
  );
};

export default HexagonGallery;
