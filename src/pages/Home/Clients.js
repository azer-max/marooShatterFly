import React, { useEffect, useState, useRef } from 'react';
import Splide from '@splidejs/splide';
import '@splidejs/splide/dist/css/splide.min.css'; // Import Splide's CSS
import { Transition } from 'react-transition-group';
import Section from 'components/Section';
// import { useTheme } from 'components/ThemeProvider';
import styles from './Clients.module.css';
import imagePaths from 'assets/logos/logos.json'; // Import the JSON file containing the image paths
import {Divider} from 'components/Divider';
import { Button } from 'components/Button';
import { CounterSection } from "components/counter";
import { reflow } from 'utils/transition';
const Clients = ({ visible, id, sectionRef, ...rest }) => {
  const [focused, setFocused] = useState(false);
  // const { theme } = useTheme();
  const splideRef = useRef(null);
  const titleId = `${id}-title`;

  useEffect(() => {
    if (visible && splideRef.current) {
      const splide = new Splide(splideRef.current, {
        type: 'loop',
        perPage: 10, // Default for larger screens
        arrows: true,
        focus: 'center',
        gap: '1rem',
        autoplay: true,
        interval: 1000,
        pauseOnHover: true,
        autoWidth: true,
        pagination: false,
        breakpoints: {
          640: {
            perPage: 4, // Show 4 images on small screens (phones)
            gap: '4.5px', // Reduce gap on small screens
          },
          1000: {
            perPage: 6, // Show 6 images on tablets
            gap: '1.5rem', // Adjust gap on tablets
          },
        },
      }).mount();

      return () => {
        splide.destroy();
      };
    }
  }, [visible]);

  return (
    <Section
      className={styles.clientsSection}
      as="section"
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      ref={sectionRef}
      aria-labelledby={titleId}
      id={id}
      {...rest}
      tabIndex={-1}
    >
      <Transition in key={visible || focused} timeout={3000}onEnter={reflow}>
        {({ status, visible }) => (
          <div className={styles.container} data-status={status}>
            <>
              <div className={styles.tag} aria-hidden>
                <Divider
                  notchWidth="64px"
                  notchHeight="8px"
                  collapsed={visible}
                  collapseDelay={1000}
                />
                <div className={styles.tagText} data-visible={visible}>
                  OUR Clients
                </div>
              </div>
              <CounterSection />
              <section
                ref={splideRef}
                className={`splide ${styles.splide}`}
                aria-label="Clients Slider"
                data-visible={visible}
              >
                <div className="splide__track">
                  <ul className="splide__list">
                    {imagePaths.files.map((file, index) => (
                      <li key={index} className="splide__slide">
                        <div className={styles.splide__slide__container}>
                          <img
                            src={require(`assets/logos${file.path}`)} // Updated path resolution
                            alt={`Client logo ${index + 1}`}
                            className={styles.logoImage}
                          />
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </section>
              <br />
              <Button iconHoverShift href="/OurClients" iconEnd="arrowRight">
                View More
              </Button>
            </>
          </div>
        )}
      </Transition>
    </Section>
  );
};

export default Clients;
