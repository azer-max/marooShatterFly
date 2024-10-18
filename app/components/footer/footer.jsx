import { Link } from '~/components/link';
import { Text } from '~/components/text';
import { classes } from '~/utils/style';
import config from '~/config.json';
import styles from './footer.module.css';
import '@fortawesome/fontawesome-free/css/all.min.css';
import icon from "~/assets/shutter.jpg"
import {socialLinks} from "~/layouts/navbar/nav-data"

export const Footer = ({ className }) => (
<footer className={styles.footer}>
      <div className={styles.container}>
        <div className={`${styles.footerCta} `}>
          <div className={styles.row}>

            <div className={`${styles.threeitem}`}>
              <div className={styles.singleCta}>
                <i className="fas fa-phone"></i>
                <div className={styles.ctaText}>
                  <h4>Call us</h4>
                  
                  <span>+20 121 086 4493</span>
                </div>
              </div>
            </div>
            <div className={`${styles.threeitem} `}>
              <div className={styles.singleCta}>
                <i className="far fa-envelope-open"></i>
                <div className={styles.ctaText}>
                  <h4>Mail us</h4>
                  <span>Info@shutterfly-eg.com</span>
                </div>
              </div>
            </div>
            <div className={`${styles.threeitem} `}>
              <div className={styles.singleCta}>
                <i className="fas fa-map-marker-alt"></i>
                <div className={styles.ctaText}>
                  <h4>Find us</h4>
                  <span>1s</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className={`${styles.footerContent} ${styles.pt5} ${styles.pb5}`}>
          <div className={styles.row}>
            <div className={`${styles.twoitem} `}>
              <div className={styles.footerWidget}>
                <div className={styles.footerLogo}>
                  <a href="/#intro">
                    <img
                      src={icon}
                      className="img-fluid"
                      alt="logo"
                    />
                  </a>
                </div>
                <div className={styles.footerText}>
                  <p>
                  Shutterfly is a premier media production company specializing in photography and videography for corporate events.
                  </p>
                </div>
                <div className={styles.footerSocialIcon}>
                  <span>Follow us</span>
                  <a href={socialLinks[2].url}>
                    <i className={`fab fa-facebook-f ${styles.face}`}></i>
                  </a>
                  <a href={socialLinks[0].url}>
                    <i className={`fab fa-instagram ${styles.insta}`}></i>
                  </a>
                  <a href={socialLinks[1].url}>
                    <i className={`fab fa-whatsapp ${styles.whats}`}></i>
                  </a>
                  <a href={socialLinks[3].url}>
                    <i className={`fa fa-envelope-open ${styles.gmail}`}></i>
                  </a>
                  
                </div>
              </div>
            </div>

            <div className={`${styles.twoitem} `}>
              <div className={styles.footerWidget}>
                <div className={styles.footerWidgetHeading}>
                  <h3>Useful Links</h3>
                </div>
                <ul>
                  <li><a href="/#project-1">Projects</a></li>
                  <li><a href="/#about-us">About</a></li>
                  <li><a href='/#services'>Services</a></li>
                  <li><a href="/#our-clients'">Our Client</a></li>
                  <li><a href="/contact">Contact</a></li>
                </ul>
              </div>
            </div>


          </div>
        </div>


      </div>
      <div className={styles.copyrightArea}>
      <div className={styles.copyrightText}>
      <p>
  &copy; 2024, All creative rights belong to <strong>Shutter Fly</strong>.</p>
  <p> Proudly designed and developed by{' '}
  <a href="https://www.amara-tech.shop/" >
    AmaraTech
  </a>.
</p>

                </div>
        </div>
    </footer>
  );
