import "./Clients";
import { Footer } from '~/components/footer';
import { baseMeta } from '~/utils/meta';
import { Intro } from './intro';
import { Profile } from './profile';
import { ProjectSummary } from './project-summary';
import { useEffect, useRef, useState } from 'react';
import config from '~/config.json';
import styles from './home.module.css';
import notFoundPoster from '~/assets/flatline.png';
import notFoundVideo from '~/assets/flatline.mp4';
import Clients from './Clients';
import Service from './services';
import videos from '~/assets/video project/video.json';
export const links = () => {
  return [
    {
      rel: 'prefetch',
      href: '/draco/draco_wasm_wrapper.js',
      as: 'script',
      type: 'text/javascript',
      importance: 'low',
    },
    {
      rel: 'prefetch',
      href: '/draco/draco_decoder.wasm',
      as: 'fetch',
      type: 'application/wasm',
      importance: 'low',
    },
  ];
};

export const meta = () => {
  return baseMeta({
    title: 'Photography & Videography',
    description: `Explore the professional photography and videography services offered by ${config.name}. Specializing in capturing memorable moments with a focus on creativity, high-quality visuals, and storytelling.`,
  });  
};

export const Home = () => {
  const [visibleSections, setVisibleSections] = useState([]);
  const [scrollIndicatorHidden, setScrollIndicatorHidden] = useState(false);
  // const [videos, setVideos] = useState([]); // State for videos
  const intro = useRef();
  const projectRefs = [useRef(), useRef(), useRef()]; // Array of refs for projects
  const details = useRef();
  const ourclient = useRef();
  const services = useRef();

  // useEffect(() => {
  //   // Fetch video data from video.json
  //   const fetchData = async () => {
  //     try {
  //       const response = await fetch('app/'); // Update the path accordingly
  //       const data = await response.json();
  //       setVideos(data); // Set the fetched data to state
  //     } catch (error) {
  //       console.error("Error fetching video data:", error);
  //     }
  //   };

  //   fetchData();
  // }, []);

  useEffect(() => {
    const sections = [intro, ourclient, services, ...projectRefs, details];

    const sectionObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const section = entry.target;
            observer.unobserve(section);
            if (visibleSections.includes(section)) return;
            setVisibleSections(prevSections => [...prevSections, section]);
          }
        });
      },
      { rootMargin: '0px 0px -10% 0px', threshold: 0.1 }
    );

    const indicatorObserver = new IntersectionObserver(
      ([entry]) => {
        setScrollIndicatorHidden(!entry.isIntersecting);
      },
      { rootMargin: '-100% 0px 0px 0px' }
    );

    sections.forEach(section => {
      sectionObserver.observe(section.current);
    });

    indicatorObserver.observe(intro.current);

    return () => {
      sectionObserver.disconnect();
      indicatorObserver.disconnect();
    };
  }, [visibleSections]);

  return (
    <div className={styles.home}>
      <Intro
        id="intro"
        sectionRef={intro}
        scrollIndicatorHidden={scrollIndicatorHidden}
      />

      <Service
        sectionRef={services}
        visible={visibleSections.includes(services.current)}
        id="services"
      />

      <Clients
        id="our-clients"
        sectionRef={ourclient}
        visible={visibleSections.includes(ourclient.current)}
      />

      {videos.slice(0, 3).map((video, index) => (
        <ProjectSummary
          key={index}
          id={`project-${index + 1}`}
          sectionRef={projectRefs[index]}
          visible={visibleSections.includes(projectRefs[index].current)}
          alternate={video.type === 'phone'}
          index={index + 1}
          title={video.title} // Assuming your video.json has a title field
          description={video.description} // Assuming your video.json has a description field
          buttonText=""// Assuming your video.json has a buttonText field
          buttonLink="" // Assuming your video.json has a buttonLink field
          model={{
            type: video.type, // Assuming your video.json has a type field
            alt: video.alt, // Assuming your video.json has an alt field
            video: video.video , // Assuming your video.json has a video field, fallback to notFoundVideo
          }}
        />
      ))}

      <Profile
        sectionRef={details}
        visible={visibleSections.includes(details.current)}
        id="about-us"
      />
      <Footer />
    </div>
  );
};
