import { motion } from "motion/react";
const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.5,
    },
  },
};

const items = {
  hidden: { opacity: 0, y: 100 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 2, ease: "easeOut" },
  },
};
const Hero = () => {
  const words = "LET'S BUILD SOMETHING AMAZING THAT REALLY WORKS!".split(" ");
  return (
    <div>
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="min-h-screen text-[10vw] flex flex-col justify-center items-center bg-black text-white"
      >
        <motion.h1 className="flex flex-wrap items-center justify-center">
          {words.map((word, index) => (
            <motion.span
              key={index}
              variants={items}
              className="mx-6 whitespace-nowrap"
            >
              {word}
            </motion.span>
          ))}
        </motion.h1>
      </motion.div>
    </div>
  );
};

export default Hero;
