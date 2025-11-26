import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

const words = [
  { id: 1, title: "First", description: "This is the first card." },
  { id: 2, title: "Second", description: "This is the second card." },
];

const Revision = () => {
  const [selectedBtn, setSelectedBtn] = useState("First");
  const selectedWord = words.find((w) => w.title === selectedBtn);

  return (
    <div className="min-h-screen w-full flex flex-col gap-10 justify-center items-center">
      <div className="flex gap-4">
        {words.map((w) => (
          <motion.div key={w.id}>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              key={w.id}
              onClick={() => setSelectedBtn(w.title)}
              className="bg-red-700 px-4 py-2 cursor-pointer rounded text-xl font-semibold"
            >
              {w.title}
            </motion.button>
          </motion.div>
        ))}
      </div>
      <AnimatePresence mode="wait">
        {selectedWord && (
          <motion.div
            key={selectedWord.title}
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ duration: 0.4 }}
          >
            <h2>{selectedWord.description}</h2>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Revision;
