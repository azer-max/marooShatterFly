import React, { useEffect, useState, useRef } from 'react';
import Splide from '@splidejs/splide';
import '@splidejs/splide/dist/css/splide.min.css'; // Import Splide's CSS
import { Transition } from '~/components/transition';
import { Section } from '~/components/section';
import { useTheme } from '~/components/theme-provider';
import { useHydrated } from '~/hooks/useHydrated';
import styles from './Clients.module.css';
import imagePaths from '~/assets/logos/logos.json'; // Import the JSON file containing the image paths
import { Divider } from '~/components/divider';
import { Heading } from '~/components/heading';
const Clients = ({ visible,id, sectionRef, ...rest }) => {
  const { theme } = useTheme();
  const isHydrated = useHydrated();
  const [isMounted, setIsMounted] = useState(false);
  const splideRef = useRef(null);

  useEffect(() => {
    setIsMounted(true);

    if (isMounted && isHydrated && splideRef.current) {
      const splide = new Splide(splideRef.current, {
        type: 'loop',
        perPage: 7, // Default for larger screens
        arrows: true,
        focus: 'center',
        gap: '1em',
        autoplay: true,
        interval: 3000,
        pauseOnHover: false,
        
        pagination:false,
        breakpoints: {

          640: {
            perPage: 3, // Show 2 images on small screens (phones)
            gap: '0.5px', // Reduce gap on small screens
           Width:"40px"
          },
          1000: {
            perPage: 5, // Show 3 images on tablets
            gap: '0.75em', // Adjust gap on tablets
          },

        },
      }).mount();

      return () => {
        splide.destroy();
      };
    }
  }, [isMounted, isHydrated]);

  return (
    <Section
      className={styles.clientsSection}
      as="section"
      ref={sectionRef}
      id={id}
      {...rest}
      aria-labelledby="clients-heading"
      tabIndex={-1}
    >
     
      
      <Transition in key={visible||theme} timeout={3000}>
        {({ status,visible }) => (
          <div className={styles.container} data-status={status}>
            {isHydrated && isMounted && (

              
              <>
              <div className={styles.tag} aria-hidden>
                <Divider
                  notchWidth="64px"
                  notchHeight="8px"
                  collapsed={!visible}
                  collapseDelay={1000}
                />
                <div className={styles.tagText} data-visible={visible}>
                  OUR Clients
                </div>
              </div>
                <section
                  ref={splideRef}
                  className={`splide ${styles.splide}`}
                  aria-label="Clients Slider"
                >
                  <div className="splide__track">
                    <ul className="splide__list">
                      {imagePaths.files.map((file, index) => (
                        <li key={index} className="splide__slide">
                          <div className={styles.splide__slide__container}>
                            <img
                              src={`app/assets/logos${file.path}`} // Updated path resolution
                              alt={`Client logo ${index + 1}`}
                              className={styles.logoImage}
                            />
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                </section>
              </>
            )}
          </div>
        )}
      </Transition>
    </Section>
  );
};

export default Clients;
