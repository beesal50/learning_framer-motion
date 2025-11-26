import { delay } from "motion";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
const buttonVariants = {
  hover: {
    scale: 1.4,
    backgroundColor: "#15803d",
  },
  tap: {
    scale: 0.95,
  },
};

const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.5,
    },
  },
  leave: {
    transition: { staggerChildren: 0.5, staggerDirection: -1 },
  },
};

const animate = {
  hidden: { opacity: 0, x: 100 },
  show: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.3, ease: "linear" },
  },
  leave: { opacity: 0, x: -100, transition: { duration: 0.3, ease: "linear" } },
};

const HoverButton = () => {
  const [btnclicked, setBtnclicked] = useState(false);
  const handleBtnClicked = (e) => {
    e.preventDefault();
    console.log("clicked");
    setBtnclicked((prev) => !prev);
  };

  return (
    <div className="flex flex-col justify-center items-center mt-50">
      <motion.button
        variants={buttonVariants}
        whileHover="hover"
        whileTap="tap"
        onClick={handleBtnClicked}
        className="bg-green-400 text-black px-4 py-2 rounded-xl cursor-pointer"
      >
        Click Me!
      </motion.button>
      <AnimatePresence mode="wait">
        {btnclicked && (
          <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            exit="leave"
            className="text-center"
          >
            <motion.h2
              variants={animate}
              className="mt-10 text-3xl font-semibold text-yellow-600"
            >
              I am Bishal Thakuri.
            </motion.h2>
            <motion.h2
              variants={animate}
              className="mt-7 text-3xl font-semibold text-yellow-600"
            >
              I live in Nepal!
            </motion.h2>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default HoverButton;
