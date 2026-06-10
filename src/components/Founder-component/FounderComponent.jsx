import "./FounderComponent.scss";
import founderImg from "../../assets/founder.png";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const useCounter = (target, duration = 2000, delay = 500) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const timeout = setTimeout(() => {
      const steps = 60;
      const stepValue = target / steps;
      let current = 0;
      const interval = setInterval(() => {
        current += stepValue;
        if (current >= target) {
          setCount(target);
          clearInterval(interval);
        } else {
          setCount(Math.floor(current));
        }
      }, duration / steps);

      return () => clearInterval(interval);
    }, delay);

    return () => clearTimeout(timeout);
  }, [target, duration, delay]);

  return count;
};

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay },
  }),
};

export const FounderComponent = () => {
  const downloads = useCounter(100, 2000, 300);
  const customers = useCounter(6, 2000, 500);
  const fortune = useCounter(5, 2000, 700);

  return (
    <div className="FounderComponentSection">
      <motion.div
        className="title"
        variants={fadeUp}
        initial="hidden"
        animate="visible"
        custom={0}
      >
        <h1>
          Trusted by the largest builder <br /> community in AI
        </h1>
      </motion.div>

      <motion.div
        className="stats"
        variants={fadeUp}
        initial="hidden"
        animate="visible"
        custom={0.2}
      >
        <div className="donwloads">
          <p className="dowloadsCount">{downloads}M+</p>
          <p className="dowloadsText">Monthly open source downloads</p>
        </div>
        <div className="customers">
          <p className="customersCount">{customers}K+</p>
          <p className="customersText">Active LangSmith customers</p>
        </div>
        <div className="fortune">
          <p className="fortuneCount">{fortune}</p>
          <p className="fortuneText">
            Of the <br /> Fortune 10
          </p>
        </div>
      </motion.div>

      <motion.div
        className="founderSection"
        variants={fadeUp}
        initial="hidden"
        animate="visible"
        custom={0.4}
      >
        <motion.div
          className="founderImagePart"
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
        >
          <img src={founderImg} alt="founder" className="founderImage" />
        </motion.div>

        <div className="founderWords">
          <motion.p
            className="titleWords"
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.6}
          >
            Founder-led. Built with operators. Backed by the best.
          </motion.p>

          {["Reflow is built by a team of operators, product leaders, and partners, led by repeat founder Uğur Kaner. He previously co-founded Collective, a category-defining startup backed by General Catalyst, Google's Gradient Ventures, Expa, and Ashton Kutcher.",
            "Today, we're building the system of record for enterprise operations, giving teams the visibility, automation, and measurable ROI needed to operate with leverage in the age of AI.",
            "We're building Reflow with operators and partners from Collective, Boundless, Proper, alongside world-class investors, including Bling, Basis Set, BTV, E2 and more."
          ].map((text, i) => (
            <motion.p
              key={i}
              className="words"
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.7 + i * 0.15}
            >
              {text}
            </motion.p>
          ))}

          <motion.p
            className="signature"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.2, delay: 1.4 }}
          >
            Uğur Kaner
          </motion.p>
          <motion.p
            className="underSignature"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 1.8 }}
          >
            FOUNDER, REFLOW
          </motion.p>
        </div>
      </motion.div>
    </div>
  );
};