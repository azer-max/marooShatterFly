import { useRef } from 'react';
import { Footer } from '~/components/footer';
import { baseMeta } from '~/utils/meta';
import HexagonGallery from './HexGrid';
import styles from './OurClients.module.css'; // Ensure proper import and naming
import { Heading } from '~/components/heading';
export const meta = () => {
  return baseMeta({
    title: 'Our Clients',
    description: `A showcase of clients who trust ${config.name} for exceptional photography and videography services, delivering creative and high-quality solutions.`,
  });
  
};

export const OurClients = () => {
  const clientRef = useRef(); // Correct ref name

  return (
    <> 
    <br /><br /><br /><br />
    <Heading align= "center" level={3} >Our Client </Heading>
    <HexagonGallery/>
      <Footer />
    </>
  );
};
