import { motion } from "motion/react";
const Try = () => {
  return (
    <>
      <div className="text-4xl h-[100vh]">
        <h1 className="text-center text-4xl m-10">Scroll Down 👇</h1>
        <motion.h2
          initial={{ opacity: 0, y: 100 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          viewport={{ once: false, amount: 0.5 }}
          className="text-5xl font-bold text-center my-32 text-white"
        >
          🚀 This Text Slides In on Scroll!
        </motion.h2>
      </div>
      <div className="h-[100vh] bg-green-600 flex flex-col justify-center items-center overflow-hidden">
        <h1>Left To Right</h1>
        <motion.h3
          initial={{ x: "-100%" }}
          whileInView={{ x: "100%" }}
          viewport={{ once: false, amount: 0.5 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          className="text-center text-8xl"
        >
          Hello!
        </motion.h3>
      </div>
      <div className="h-[100vh] bg-gray-800 flex flex-col justify-center items-center">
        <h1>Right to Left</h1>
        <motion.h3
          initial={{ x: "100%" }}
          whileInView={{ x: "-100%" }}
          viewport={{ once: false, amount: 0.5 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          className="text-center text-8xl"
        >
          Bishal..
        </motion.h3>
      </div>
    </>
  );
};

export default Try;
