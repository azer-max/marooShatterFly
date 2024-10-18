import React, { useEffect, useState } from 'react';
import styles from './counter.module.css'; // Import the CSS module
import { Transition } from '~/components/transition';
import { Section } from '~/components/section';
import { useTheme } from '~/components/theme-provider';
import { useHydrated } from '~/hooks/useHydrated';
import { Divider } from '~/components/divider';
import {Text} from '~/components/text';
import { Heading} from '~/components/heading';
import '@fortawesome/fontawesome-free/css/all.min.css';
const Counter = ({ icon, number, text, speed }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (count < number) {
      const incrementTime = speed / number; // Time per increment
      const timer = setInterval(() => {
        setCount((prev) => {
          if (prev < number) {
            return Math.min(prev + 1, number);
          } else {
            clearInterval(timer);
            return prev; // Stop counting when target is reached
          }
        });
      }, incrementTime);

      return () => clearInterval(timer); // Cleanup interval on unmount
    }
  }, [number, speed]); // Removed count from dependencies

  return (
    <div className={`${styles.counter} ${styles.colFourth}`}>
      <i className={`fa ${icon} fa-2x ${styles.fa2x}`}></i>
      <Heading className={styles.countTitle}
      as ="h2"
      level={3}
      >{count.toLocaleString()}+</Heading>
      <Heading 
      className={styles.countText}>{text}</Heading>
    </div>
  );
};

export const CounterSection = () => {
     return(

        <div className={styles.wrapper}>
    <Counter key="code" icon=" fas fa-handshake" number={600} text="Happy Customers" speed={2500} />
    <Counter key="coffee" icon="fas fa-camera" number={250} text="Project" speed={3500} />
    <Counter key="lightbulb" icon="fa-users" number={15} text="Talented employees" speed={4500} />

      </div>


     );
    
};

// export default CounterSection;


