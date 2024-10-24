// import { useRef } from 'react';
import  Footer  from 'components/Footer';
import HexagonGallery from './HexGrid';
// import styles from './OurClients.module.css'; // Ensure proper import and naming
import  Heading  from 'components/Heading';
import { Helmet } from 'react-helmet';
export const OurClients = () => {
  // const clientRef = useRef(); // Correct ref name

  return (
    <> 
    <Helmet>
        <meta
          name="Photography & Videography"
          content="Explore the professional photography and videography services offered by Shutterfly. Specializing in capturing memorable moments with a focus on creativity, high-quality visuals, and storytelling."
        />
        <title>Our Clients - Shutterfly</title> {/* You can also dynamically change the page title */}
      </Helmet>
    <br /><br /><br /><br />
    <Heading align= "center" level={3} >Our Client </Heading>
    <HexagonGallery/>
      <Footer />
    </>
  );
};
