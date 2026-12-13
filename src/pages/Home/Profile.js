import { Button } from 'components/Button';
import DecoderText from 'components/DecoderText';
import {Divider} from 'components/Divider';
import Heading from 'components/Heading';
import Section from 'components/Section';
import Text from 'components/Text';
import { Transition } from 'react-transition-group';
import { Fragment, useState } from 'react';
import styles from './profile.module.css';
import CardComponent from './mission-vission';

const ProfileText = ({ visible, titleId }) => (
  <Fragment>
    <Heading className={styles.title} data-visible={visible} level={3} id={titleId}>
      <DecoderText text="SHUTTER FLY" start={visible} delay={500} />
    </Heading>
    <Text className={styles.description} data-visible={visible} size="l" as="p">
      Shutterfly is a premier media production company specializing in photography and videography for corporate events. With a rich history in freelance services, we bring extensive expertise to the corporate sector. Our mission is to deliver high-quality visual content that enhances your brand’s story through compelling storytelling.
    </Text>
  </Fragment>
);

export const Profile = ({ id, visible, sectionRef }) => {
  const [focused, setFocused] = useState(false);
  const titleId = `${id}-title`;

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
        {state => {
          const isVisible = state === 'entered' || state === 'entering'; // Determine if the content is visible
          return (
            <div className={styles.content}>
              <div className={styles.coulmn}>
                <div className={styles.tag} aria-hidden>
                  <Divider
                    notchWidth="64px"
                    notchHeight="8px"
                    collapsed={!isVisible}
                    collapseDelay={1000}
                  />
                  <div className={styles.tagText} data-visible={isVisible}>
                    About Us
                  </div>
                </div>
                <ProfileText visible={isVisible} titleId={titleId} />
                <Button
                  secondary
                  className={styles.button}
                  data-visible={isVisible}
                  href="/contact"
                  icon="send"
                >
                  Send me a message
                </Button>
              </div>
              <div className={styles.coulmn}>
                <CardComponent />
              </div>
            </div>
          );
        }}
      </Transition>
    </Section>
  );
};

export default Profile;
