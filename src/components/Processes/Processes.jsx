import "./Processes.scss";
import stageImage1 from "../../assets/stage1.png";
import stageImage2 from "../../assets/stage2.png";
import stageImage3 from "../../assets/stage3.png";
import stageImage4 from "../../assets/stage4.png";
import { motion } from "framer-motion";

const stages = [
  {
    number: "01",
    title: "Pre-Concept",
    text: "We clarify objectives, constraints, and commercial drivers, establishing a brief that aligns ambition with operational reality.",
    image: stageImage1,
    alt: "stage 1",
  },
  {
    number: "02",
    title: "Concept Design",
    text: "We translate strategy into a clear spatial concept, testing ideas against brand, experience, and feasibility.",
    image: stageImage2,
    alt: "stage 2",
  },
  {
    number: "03",
    title: "Schematic Design",
    text: "We develop the concept into coordinated layouts and systems, resolving key decisions before time and cost escalate.",
    image: stageImage3,
    alt: "stage 3",
  },
  {
    number: "04",
    title: "Detail Design",
    text: "We develop the design intent into coordinated, buildable detail, resolving interfaces, materials, and systems before construction begins.",
    image: stageImage4,
    alt: "stage 4",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay },
  }),
};

export const Processes = () => {
  return (
    <div className="ProcessesSection">
      <motion.div
        className="title"
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        custom={0}
      >
        <p className="titleText">
          Our work follows a clear, structured process, <br /> allowing
          creativity to sit alongside commercial and <br /> technical rigour.
        </p>
        <p className="titleProcesses">(Process)</p>
      </motion.div>

      <div className="ProcessesStages">
        {stages.map((stage, i) => (
          <motion.div
            key={stage.number}
            className="stage"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            custom={0.15 * i}
          >
            <p className="stageNumber">{stage.number}</p>
            <p className="stageTitle">{stage.title}</p>
            <p className="stageText">{stage.text}</p>
            <p className="stageButton">
              Learn more <span>↗</span>
            </p>
            <motion.img
              src={stage.image}
              alt={stage.alt}
              className="stageImage"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: 0.2 + i * 0.15 }}
            />
          </motion.div>
        ))}
      </div>

      <motion.div
        className="downPart"
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.5 }}
        custom={0.2}
      >
        <p>
          Join 300,000+ owners, directors, teachers, and <br /> families already
          on Playground
        </p>
      </motion.div>
    </div>
  );
};