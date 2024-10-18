import React, { useEffect, useState } from 'react';
import styles from './services.module.css'; // Import the CSS module
import { Transition } from '~/components/transition';
import { Section } from '~/components/section';
import { useTheme } from '~/components/theme-provider';
import { Heading } from '~/components/heading';
import { Divider } from '~/components/divider';
import gif1 from "~/assets/gfif/01.gif"
import gif2 from "~/assets/gfif/02.gif"
import gif3 from "~/assets/gfif/03.gif"
import gif4 from "~/assets/gfif/04.gif"
import gif5 from "~/assets/gfif/05.gif"
import gif6 from "~/assets/gfif/06.gif"
import gif7 from "~/assets/gfif/07.gif"
import gif8 from "~/assets/gfif/08.gif"
import gif9 from "~/assets/gfif/09.gif"

const Service = ({ visible, id, sectionRef }) => {
  const [focused, setFocused] = useState(false);
  const titleId = `${id}-title`;
  const { theme } = useTheme();
  useEffect(() => {
    import("https://cdn.jsdelivr.net/npm/animateplus@2/animateplus.js").then(({ default: animate }) => {
      animate({
        elements: `.${styles.serviceBlock}`, // Use the imported CSS module class name
        duration: 2000,
        delay: (index) => index * 100,
        transform: ["scale(0)", "scale(1)"],
      });
    });
  }, []); // Empty dependency array to run once when the component mounts

  return (
    <Section
      className={styles.profile}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      as="section"
      id={id}
      ref={sectionRef}
      aria-labelledby={titleId}
      tabIndex={-1}
    >
      <Transition in={visible || focused} timeout={0}>
        {({ visible, nodeRef }) => (
          <>

              <div className={styles.tag} aria-hidden>
                <Divider
                  notchWidth="64px"
                  notchHeight="8px"
                  collapsed={!visible}
                  collapseDelay={1000}
                />
                <div className={styles.tagText} data-visible={visible}>
                  OUR Services
                </div>
              </div>
          <div className={styles.ourServiceSass}>
            <div className={styles.container}>
              <div className={styles.innerWrapper}>
                <div className={styles.row }>
                  {/* First Service Block */}
                  <div className={`${styles.singleBlock} col-lg-4`} data-aos="fade-up"data-visible={visible}>
                    <div className={styles.serviceBlock}>
                      <div className={styles.hoverContent}></div>
                      <i className="flaticon-web user"></i>
                      <h5 className={styles.title}>
                        <a href="#">Event Photography</a>
                      </h5>
                      <p>
                      Capture memorable moments at events, ensuring a blend of candid and posed shots.
                      </p>
                      <a className={styles.detailButton} href="#">
                        <i className={styles.iconImg}>
                          <img
                            src={gif1} 
                            width="100%"
                            alt="User Icon"
                          />
                        </i>
                      </a>
                    </div>
                  </div>

                  {/* Second Service Block */}
                  <div className={`${styles.singleBlock} col-lg-4`} data-visible={visible}>
                    <div className={styles.serviceBlock}>
                      <div className={styles.hoverContent}></div>
                      <i className="flaticon-value icon-s"></i>
                      <h5 className={styles.title}>
                        <a href="#">Product Photography</a>
                      </h5>
                      <p>
                      Highlight products with professional lighting and composition to enhance their appeal
                      </p>
                      <a className={styles.detailButton} href="#">
                        <i className={styles.iconImg}>
                          <img
                            src={gif5} 
                            width="100%"
                            alt="Features Icon"
                          />
                        </i>
                      </a>
                    </div>
                  </div>

                  {/* Third Service Block */}
                  <div className={`${styles.singleBlock} col-lg-4`} data-aos="fade-up" data-aos-delay="500"data-visible={visible}>
                    <div className={styles.serviceBlock}>
                      <div className={styles.hoverContent}></div>
                      <i className="flaticon-login icon-s"></i>
                      <h5 className={styles.title}>
                        <a href="#">Portrait Photography</a>
                      </h5>
                      <p>
                      Create stunning portraits for individuals, families, and corporate clients.
                      </p>
                      <a className={styles.detailButton} href="#">
                        <i className={styles.iconImg}>
                          <img
                            src={gif3} 
                            width="100%"
                            alt="Security Icon"
                          />
                        </i>
                      </a>
                    </div>
                  </div>

                  {/* Fourth Service Block */}
                    <div className={`${styles.singleBlock} col-lg-4`} data-aos="fade-up" data-aos-delay="500"data-visible={visible}>
                    <div className={styles.serviceBlock}>
                      <div className={styles.hoverContent}></div>
                      <i className="flaticon-login icon-s"></i>
                      <h5 className={styles.title}>
                        <a href="#">Corporate Videograph</a>
                      </h5>
                      <p>
                      Producing videos for businesses, including promotional videos, training videos, company profiles, and testimonials.

                      </p>
                      <a className={styles.detailButton} href="#">
                        <i className={styles.iconImg}>
                          <img
                            src={gif9} 
                            width="100%"
                            alt="Security Icon"
                          />
                        </i>
                      </a>
                    </div>
                  </div>

                   {/* 5th Service Block */}
                   <div className={`${styles.singleBlock} col-lg-4`} data-aos="fade-up" data-aos-delay="500"data-visible={visible}>
                    <div className={styles.serviceBlock}>
                      <div className={styles.hoverContent}></div>
                      <i className="flaticon-login icon-s"></i>
                      <h5 className={styles.title}>
                        <a href="#">Commercial Videography</a>
                      </h5>
                      <p>
                      Food Videography, product Videography, 
                      </p>
                      <a className={styles.detailButton} href="#">
                        <i className={styles.iconImg}>
                          <img
                            src={gif8} 
                            width="100%"
                            alt="Security Icon"
                          />
                        </i>
                      </a>
                    </div>
                  </div>
  

                    {/* 6th Service Block */}
                  <div className={`${styles.singleBlock} col-lg-4`} data-aos="fade-up" data-aos-delay="500"data-visible={visible}>
                    <div className={styles.serviceBlock}>
                      <div className={styles.hoverContent}></div>
                      <i className="flaticon-login icon-s"></i>
                      <h5 className={styles.title}>
                        <a href="#">Documentary Videography</a>
                      </h5>
                      <p>
                      Produces short and long-form documentaries, interviews, and educational documentaries.
                      </p>
                      <a className={styles.detailButton} href="#">
                        <i className={styles.iconImg}>
                          <img
                            src={gif6} 
                            width="100%"
                            alt="Security Icon"
                          />
                        </i>
                      </a>
                    </div>
                  </div>

                  


                </div>
              </div>
            </div>
          </div>
          
          </>
          
        )}
      </Transition>
    </Section>
  );
};

export default Service;
