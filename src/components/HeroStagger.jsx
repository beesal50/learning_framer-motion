import { motion } from "framer-motion";

const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.5, // delay each word
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 50 },
  show: { opacity: 1, y: 0, transition: { duration: 2, ease: "easeOut" } },
};

const HeroStagger = () => {
  const words = "LET'S BUILD SOMETHING AMAZING".split(" ");

  return (
    <motion.div
      className="min-h-screen flex flex-col justify-center items-center bg-black"
      variants={container}
      initial="hidden"
      animate="show"
    >
      <h1 className="text-white text-[10vw] font-bold flex flex-wrap justify-center tracking-tight text-center">
        {words.map((word, index) => (
          <motion.span
            key={index}
            variants={item}
            className="mx-2 whitespace-nowrap"
          >
            {word}
          </motion.span>
        ))}
      </h1>
    </motion.div>
  );
};

export default HeroStagger;
