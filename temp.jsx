import React, { useEffect, useState, useRef } from 'react';
import Splide from '@splidejs/splide';
import '@splidejs/splide/dist/css/splide.min.css';
import { Transition } from '~/components/transition';
import { Section } from '~/components/section';
import { useTheme } from '~/components/theme-provider';
import { useHydrated } from '~/hooks/useHydrated';
import styles from './clients.module.css';

const Clients = ({ id, sectionRef, ...rest }) => {
  const { theme } = useTheme();
  const isHydrated = useHydrated();
  const [isMounted, setIsMounted] = useState(false);
  const splideRef = useRef(null);

  useEffect(() => {
    setIsMounted(true);

    // Check if the element is mounted and hydrated
    if (isMounted && isHydrated && splideRef.current) {
      console.log("Mounted and Hydrated:", isMounted, isHydrated);

      const splide = new Splide(splideRef.current, {
        type: 'loop',
        perPage: 4,
        arrows: true,
        pagination: true,
        focus: 'center',
        gap: '1em',
        autoplay: true, // Enable autoplay
        interval: 3000, // Time between slide transitions (in milliseconds)
        pauseOnHover: false,
      }).mount();

      return () => {
        splide.destroy(); // Cleanup on unmount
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
      <Transition in key={theme} timeout={3000}>
        {({ status }) => (
          <div className={styles.container} data-status={status}>
            {isHydrated && isMounted && (
              <>
                <h2 id="clients-heading" className={styles.heading}>Our Clients</h2>
                <section ref={splideRef} className={`splide ${styles.splide}`} aria-label="Clients Slider">
                  <div className="splide__track">
                    <ul className="splide__list">
                      {Array.from({ length: 8 }, (_, index) => (
                        <li key={index} className="splide__slide">
                          <div className="splide__slide__container">
                            <h3>Client {index + 1}</h3>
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
