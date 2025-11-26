import { motion } from "motion/react";
const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.3,
      delayChildren: 0.2,
    },
  },
};
const item = {
  hidden: { opacity: 0, y: 50 },
  show: { opacity: 1, y: 0, transition: { duration: 1, ease: "easeOut" } },
};
const StaggeredGrid = () => {
  return (
    <div>
      <motion.div
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: "linear" }}
        className="text-center text-6xl mt-8 mb-12 font-semibold"
      >
        My Awesome Projects
      </motion.div>
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 w-full gap-10 bg-gray-100 text-black px-8 py-12 rounded-lg"
      >
        {Array.from({ length: 6 }).map((_, index) => (
          <motion.div
            key={index}
            variants={item}
            className="border border-black p-4 rounded-xl grid gap-2 hover:scale-105 transition duration-200 cursor-pointer"
          >
            <h1 className="text-xl font-bold">Project {index + 1}</h1>
            <p className="text-sm text-zinc-800">
              A brief description of what this project is all about.
            </p>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
};

export default StaggeredGrid;
