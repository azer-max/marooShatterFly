// import { Button } from 'components/Button';
import {Divider} from 'components/Divider';
import Heading from 'components/Heading';
import { deviceModels } from 'components/Model/device-models';
import Section from 'components/Section';
import Text from 'components/Text';
import { useTheme } from 'components/ThemeProvider';
import { Transition } from 'react-transition-group';
import {Loader} from 'components/Loader';
import useWindowSize from 'hooks/useWindowSize';
import { Suspense, lazy, useState } from 'react';
import { cssProps, media } from 'utils/style';
import { useHydrated } from 'hooks/useHydrated';
import katakana from 'assets/katakana.svg';
import styles from './project-summary.module.css';
import { reflow } from 'utils/transition';
const Model = lazy(() =>
  import('components/Model').then(module => ({ default: module.Model }))
);

export const ProjectSummary = ({
  id,
  visible: sectionVisible,
  sectionRef,
  index,
  title,
  description,
  model,
  buttonText,
  buttonLink,
  alternate,
  ...rest
}) => {
  const [focused, setFocused] = useState(false);
  const [modelLoaded, setModelLoaded] = useState(false);
  const { theme } = useTheme();
  const { width } = useWindowSize();
  const isHydrated = useHydrated();
  const titleId = `${id}-title`;
  const isMobile = width <= media.tablet;
  const svgOpacity = theme === 'light' ? 0.7 : 1;
  const indexText = index < 10 ? `0${index}` : index;
  const phoneSizes = `(max-width: ${media.tablet}px) 30vw, 20vw`;
  // const laptopSizes = `(max-width: ${media.tablet}px) 80vw, 40vw`;

  const handleModelLoad = () => {
    setModelLoaded(true);
  };

  const renderKatakana = (device, visible) => (
    <svg
      type="project"
      data-visible={visible && modelLoaded}
      data-light={theme === 'light'}
      style={cssProps({ opacity: svgOpacity })}
      className={styles.svg}
      data-device={device}
      viewBox="0 0 755 136"
    >
      <use href={`${katakana}#katakana-project`} />
    </svg>
  );

  const renderDetails = (visible) => (
    <div className={styles.details}>
      <div aria-hidden className={styles.index}>
        <Divider
          notchWidth="64px"
          notchHeight="8px"
          collapsed={!visible}
          collapseDelay={1000}
        />
        <span className={styles.indexNumber} data-visible={visible}>
          {indexText}
        </span>
      </div>
      <Heading
        level={3}
        as="h2"
        className={styles.title}
        data-visible={visible}
        id={titleId}
      >
        {title}
      </Heading>
      <Text className={styles.description} data-visible={visible} as="p">
        {description}
      </Text>
      {/* Uncomment if needed */}
      {/* <div className={styles.button} data-visible={visible}>
        <Button iconHoverShift href={buttonLink} iconEnd="arrow-right">
          {buttonText}
        </Button>
      </div> */}
    </div>
  );

  const renderPreview = (visible) => (
    <div className={styles.preview}>
      {model.type === 'laptop' && (
        <>
          {renderKatakana('laptop', visible)}
          <div className={styles.model} data-device="laptop">
            {!modelLoaded && (
              <Loader center className={styles.loader} data-visible={visible} />
            )}
            {isHydrated && visible && (
              <Suspense fallback={<Loader center className={styles.loader} />}>
                <Model
                  alt={model.alt}
                  cameraPosition={{ x: 0, y: 0, z: 10 }}
                  showDelay={700}
                  onLoad={handleModelLoad}
                  show={visible}
                  models={[
                    {
                      ...deviceModels.laptop,
                      videoURL: model.video,
                    },
                  ]}
                />
              </Suspense>
            )}
          </div>
        </>
      )}
      {model.type === 'phone' && (
        <>
          {renderKatakana('phone', visible)}
          <div className={styles.model} data-device="phone">
            {!modelLoaded && (
              <Loader center className={styles.loader} data-visible={visible} />
            )}
            {isHydrated && visible && (
              <Suspense fallback={<Loader center className={styles.loader} />}>
                <Model
                  alt={model.alt}
                  cameraPosition={{ x: 0, y: 0, z: 11.5 }}
                  showDelay={300}
                  onLoad={handleModelLoad}
                  show={visible}
                  models={[
                    {
                      ...deviceModels.phone,
                      position: { x: 0, y: 0.7, z: 0.3 },
                      videoURL: model.video,
                      texture: {
                        sizes: phoneSizes,
                      },
                    },
                  ]}
                />
              </Suspense>
            )}
          </div>
        </>
      )}
    </div>
  );

  return (
    <Section
      className={styles.summary}
      data-alternate={alternate}
      data-first={index === 1}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      as="section"
      aria-labelledby={titleId}
      ref={sectionRef}
      id={id}
      tabIndex={-1}
      {...rest}
    >
      <div className={styles.content}>
        <Transition in={sectionVisible || focused} timeout={0} onEnter={reflow}>
          {({Visible }) => {
            // console.log('Visible state:', sectionVisible); // Debugging log
            return (
              <>
                {!alternate && !isMobile && (
                  <>
                    {renderDetails(sectionVisible)}
                    {renderPreview(sectionVisible)}
                  </>
                )}
                {(alternate || isMobile) && (
                  <>
                    {renderPreview(sectionVisible)}
                    {renderDetails(sectionVisible)}
                  </>
                )}
              </>
            );
          }}
        </Transition>
      </div>
    </Section>
  );
};
