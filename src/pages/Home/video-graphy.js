import React, { useRef, useEffect, useState } from "react";
import Slider from "react-slick";
import styles from "./video-graphy.module.css";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

export const Videography = () => {
  const primaryRef = useRef(null);
  const secondaryRef = useRef(null);
  const [isPause, setIsPause] = useState(false);
  const [percentTime, setPercentTime] = useState(0);
  const time = 2; // Time for progress bar in seconds

  useEffect(() => {
    const interval = setInterval(() => {
      if (!isPause) {
        setPercentTime((prev) => {
          const next = prev + (100 / (time * 1000)) * 30; // Progress increment
          if (next >= 100) {
            primaryRef.current.slickNext(); // Move to next slide
            return 0;
          }
          return next;
        });
      }
    }, 30);

    return () => clearInterval(interval);
  }, [isPause]);

  const settingsPrimary = {
    asNavFor: secondaryRef.current,
    arrows: true,
    slidesToShow: 1,
    infinite: true,
    pauseOnHover: true,
    beforeChange: () => setPercentTime(0),
  };
  
  const settingsSecondary = {
    asNavFor: primaryRef.current,
    slidesToShow: 6, // Adjust this to fit all cards in one row
    swipeToSlide: true,
    focusOnSelect: true,
    responsive: [
      {
        breakpoint: 768, // Tablet view
        settings: {
          slidesToShow: 4,
        },
      },
      {
        breakpoint: 576, // Mobile view
        settings: {
          slidesToShow: 2,
        },
      },
    ],
  };

  return (
    <div className={styles.wrapper}>
      <div className={styles.container}>
        <div className={styles.primary__nav__holder}>
          <Slider {...settingsPrimary} ref={primaryRef}>
            <div className={styles.box1}>PROMOTIONAL AND EVENT</div>
            <div className={styles.box1}>OFFICE LOCATION TOUR</div>
            <div className={styles.box1}>CORPORATE EVENTS</div>
            <div className={styles.box1}>SPORTS</div>
            <div className={styles.box1}>WEDDINGS</div>
            <div className={styles.box1}>RAMADAN</div>
            <div className={styles.box1}>REAL ESTATE</div>
          </Slider>
        </div>
        <div className={styles.secondary_nav_holder}>
          <Slider {...settingsSecondary} ref={secondaryRef}>
            <div className={styles.box2}>PROMOTIONAL</div>
            <div className={styles.box2}>OFFICE LOCATION</div>
            <div className={styles.box2}>CORPORATE</div>
            <div className={styles.box2}>SPORTS</div>
            <div className={styles.box2}>WEDDINGS</div>
            <div className={styles.box2}>RAMADAN</div>
            <div className={styles.box2}>REAL ESTATE</div>
          </Slider>
        </div>
      </div>
    </div>
  );
};
