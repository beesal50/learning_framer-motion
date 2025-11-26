import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
const cards = [
  { id: 1, title: "Card One", description: "This is the first card." },
  { id: 2, title: "Card Two", description: "This is the second card." },
];
const SharedLayoutExample = () => {
  const [selectedId, setSelectedId] = useState(null);
  const selectedCard = cards.find((c) => c.id === selectedId);
  console.log(selectedId);

  return (
    <div className="min-h-screen w-full flex flex-wrap  justify-center items-center bg-white">
      <div className="flex gap-16">
        {cards.map((card) => (
          <motion.div
            key={card.id}
            layoutId={`card-${card.id}`}
            onClick={() => setSelectedId(card.id)}
            className="bg-green-800 text-2xl rounded-xl p-8  cursor-pointer"
          >
            {card.title}
          </motion.div>
        ))}
        <AnimatePresence>
          {selectedId && (
            <motion.div
              layoutId={`card-${selectedId}`}
              transition={{ duration: 0.4 }}
              className="fixed top-0 left-0 w-full h-screen bg-black text-white flex items-center justify-center"
            >
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: 0.3 }}
                onClick={() => setSelectedId(null)}
                className="absolute top-10 right-16 text-4xl rounded-full px-4 py-2  cursor-pointer"
              >
                X
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: "100%" }}
                animate={{ opacity: 1, y: "0" }}
                transition={{ duration: 0.4, delay: 0.3 }}
                className="bg-white text-black p-12 px-24 text-center rounded-xl"
                onClick={(e) => e.stopPropagation()}
              >
                <h1 className="text-4xl mb-5">{selectedCard.title}</h1>
                <p className="text-lg text-zinc-700">
                  {selectedCard.description}
                </p>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default SharedLayoutExample;
