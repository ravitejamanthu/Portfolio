import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";

function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-4 py-20 md:px-6">
      <SectionHeading title="About" subtitle="A little about my background and direction." />
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.55 }}
        whileHover={{ y: -4 }}
        className="card-premium hover-glow rounded-3xl p-8"
      >
        <p className="text-base leading-8 text-slate-700 dark:text-slate-300 md:text-lg">
          I am a 2025 Computer Science and Engineering graduate with skills in Python and SQL,
          currently training in data engineering. I have built deep learning and database-backed
          web applications, and led a four-member project team. I am interested in applying my
          skills to data and analytics consulting.
        </p>
      </motion.div>
    </section>
  );
}

export default About;
