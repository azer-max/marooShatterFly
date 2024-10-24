import { useState, useEffect, useRef } from 'react';
import { Helmet } from 'react-helmet';
import Intro from 'pages/Home/Intro';
import { ProjectSummary } from 'pages/Home/project-summary';
import Service from 'pages/Home/services';
import Profile from 'pages/Home/Profile';
import Footer from 'components/Footer';
import Clients from './Clients';
import { usePrefersReducedMotion, useRouteTransition } from 'hooks';
import { useLocation } from 'react-router-dom';
import videos from 'assets/video_project/video.json';  // Ensure this file exists and contains data
import iphone11 from 'assets/iphone-11.glb';
import macbookPro from 'assets/macbook-pro.glb';
import './index.css';

const disciplines = ['Editor', 'Creator', 'Production', 'Graphics'];
const videosref = require.context('assets/video_project/', false, /\.(mp4|webm)$/);
const videoFiles = videosref.keys().map(videosref);
const Home = () => {
  const { status } = useRouteTransition();
  const { hash, state } = useLocation();
  const initHash = useRef(true);
  const [visibleSections, setVisibleSections] = useState([]);
  const [scrollIndicatorHidden, setScrollIndicatorHidden] = useState(false);

  const intro = useRef();
  const services = useRef();
  const projectRefs = [useRef(), useRef(), useRef()];
  const about = useRef();
  const clients = useRef();
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const revealSections = [
      intro,
      ...projectRefs,
      about,
      services,
      clients
    ];

    const sectionObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const section = entry.target;
            observer.unobserve(section);
            if (!visibleSections.includes(section)) {
              setVisibleSections(prevSections => [...prevSections, section]);
            }
          }
        });
      },
      { rootMargin: '0px 0px -10% 0px' }
    );

    const indicatorObserver = new IntersectionObserver(
      ([entry]) => {
        setScrollIndicatorHidden(!entry.isIntersecting);
      },
      { rootMargin: '-100% 0px 0px 0px' }
    );

    revealSections.forEach(section => {
      if (section.current) {
        sectionObserver.observe(section.current);
      }
    });

    if (intro.current) {
      indicatorObserver.observe(intro.current);
    }

    return () => {
      sectionObserver.disconnect();
      indicatorObserver.disconnect();
    };
  }, [visibleSections]);

  useEffect(() => {
    const hasEntered = status === 'entered';
    const supportsNativeSmoothScroll = 'scrollBehavior' in document.documentElement.style;
    let scrollObserver;
    let scrollTimeout;

    const handleHashchange = (hash, scroll) => {
      clearTimeout(scrollTimeout);
      const hashSections = [intro,
        ...projectRefs,
        about,
        services,
        clients];
      const hashString = hash.replace('#', '');
      const element = hashSections.find(item => item.current.id === hashString);
      console.log(`Scrolling to ${element?.current?.id}`);
      if (!element) return;

      const behavior = scroll && !prefersReducedMotion ? 'smooth' : 'instant';
      const top = element.current.offsetTop;

      scrollObserver = new IntersectionObserver(
        (entries, observer) => {
          const [entry] = entries;
          if (entry.isIntersecting) {
            scrollTimeout = setTimeout(() => {
              element.current.focus();
            }, prefersReducedMotion ? 0 : 400);
            observer.unobserve(entry.target);
          }
        },
        { rootMargin: '-20% 0px -20% 0px' }
      );

      scrollObserver.observe(element.current);

      if (supportsNativeSmoothScroll) {
        window.scroll({
          top,
          left: 0,
          behavior,
        });
      } else {
        window.scrollTo(0, top);
      }
    };

    if (hash && initHash.current && hasEntered) {
      handleHashchange(hash, false);
      initHash.current = false;
    } else if (!hash && initHash.current && hasEntered) {
      window.scrollTo(0, 0);
      initHash.current = false;
    } else if (hasEntered) {
      handleHashchange(hash, true);
    }

    return () => {
      clearTimeout(scrollTimeout);
      if (scrollObserver) {
        scrollObserver.disconnect();
      }
    };
  }, [hash, state, prefersReducedMotion, status]);
  console.log('Component mounted');
  return (
    <div className="home">
      <Helmet>
        <title>Shutter fly</title>
        <meta
          name="Photography & Videography"
          content="Explore the professional photography and videography services offered by Shutter fly. Specializing in capturing memorable moments with a focus on creativity, high-quality visuals, and storytelling."
        />
        <link rel="prefetch" href={iphone11} as="fetch" crossorigin="" />
        <link rel="prefetch" href={macbookPro} as="fetch" crossorigin="" />
      </Helmet>
      <Intro
        id="intro"
        sectionRef={intro}
        disciplines={disciplines}
        scrollIndicatorHidden={scrollIndicatorHidden}
      />
      <Service
        sectionRef={services}
        visible={visibleSections.includes(services.current)}
        id="services"
      />
      <Clients
        id="clients"
        sectionRef={clients}
        visible={visibleSections.includes(clients.current)}
      />
      {/* <ProjectSummary
          key={0}
          id={`project-1`}
          sectionRef={projectRefs[1]}
          visible={visibleSections.includes(projectRefs[1].current)}
          alternate
          index="1"
          title="Project  "
          description="Project"
          buttonText=""
          buttonLink=""
          model={{
            type: "phone",
            alt: "Smart Sparrow lesson builder",
            video: testvideo,
          }}
        /> */}
      {videos?.length > 0 && videos.slice(0, 3).map((video, index) => (
        <ProjectSummary
          key={index}
          id={`project-${index + 1}`}
          sectionRef={projectRefs[index]}
          visible={visibleSections.includes(projectRefs[index]?.current)}
          alternate={video.type === 'phone'}
          index={index + 1}
          title={video.title}
          description={video.description}
          buttonText=""
          buttonLink=""
          model={{
            type: video.type,
            alt: video.alt,
            video: videoFiles[index],
          }}
        />
      ))}
      <Profile
        sectionRef={about}
        visible={visibleSections.includes(about.current)}
        id="about-us"
      />
      <Footer />
    </div>
  );
};

export default Home;
