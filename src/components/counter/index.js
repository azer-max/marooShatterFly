import React, { useEffect, useState } from 'react';
import styles from './counter.module.css'; // Import the CSS module
import Heading from 'components/Heading'; // Import Heading component
import '@fortawesome/fontawesome-free/css/all.min.css'; // Font Awesome CSS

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
  }, [count, number, speed]); // count included as a dependency

  return (
    <div className={`${styles.counter} ${styles.colFourth}`}>
      <i className={` ${icon} fa-2x ${styles.fa2x}`}></i>
      <Heading className={styles.countTitle} as="h2" level={3}>
        {count.toLocaleString()}+
      </Heading>
      <Heading className={styles.countText}>{text}</Heading>
    </div>
  );
};

export const CounterSection = () => {
  return (
    <div className={styles.wrapper}>
      <Counter key="code" icon="fas fa-handshake" number={600} text="Happy Customers" speed={2500} />
      <Counter key="coffee" icon="fas fa-camera" number={250} text="Projects" speed={3500} />
      <Counter key="lightbulb" icon="fa fa-users" number={15} text="Talented Employees" speed={4500} />
    </div>
  );
};

// Uncomment the line below to export the CounterSection by default
export default CounterSection;
