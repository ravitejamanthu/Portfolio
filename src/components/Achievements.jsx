import { motion } from "framer-motion";
import { FaAward } from "react-icons/fa";
import SectionHeading from "./SectionHeading";

const items = [
  "Data Engineering Training — Sri Sathya Sai Skill Development Programme, November 1, 2026 to present. Practicing Python, database creation, table management and SQL queries.",
  "B.Tech in Computer Science and Engineering, Nalla Malla Reddy Engineering College, JNTU Hyderabad (2021–2025), CGPA 7.92/10.",
  "Intermediate (MPC), Sri Venkateshwara Junior College, Karimnagar (2019–2021), 95%.",
  "Languages: Telugu and English (advanced); Hindi (basic).",
  'Co-authored “Bone Fracture Detection System,” published in the Journal of Neonatal Surgery, Volume 14, Issue 14s (2025).'
];

function Achievements() {
  return (
    <section className="bg-slate-100/70 py-20 dark:bg-slate-900/40">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <SectionHeading title="Education and Highlights" subtitle="Education, current training and research." />
        <div className="relative grid gap-5 md:grid-cols-2">
          <div className="absolute left-2 top-0 hidden h-full w-0.5 bg-gradient-to-b from-indigo-400 to-blue-500/20 md:block" />
          {items.map((item, index) => (
            <motion.article
              key={item}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              whileHover={{ y: -4 }}
              className="card-premium hover-glow relative rounded-2xl md:ml-6"
            >
              <div className="flex items-start gap-3">
                <FaAward className="mt-1 text-indigo-600 dark:text-indigo-300" />
                <p className="text-sm leading-7 text-slate-700 dark:text-slate-300">{item}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Achievements;
