import { AnimatePresence, motion, spring } from "motion/react";
import { useState } from "react";
const tabs = ["Design", "Code", "3D"];
const Contents = {
  Design: "🎨 Design is where it begins.",
  Code: "💻 Code brings it to life.",
  "3D": "🧊 Dive into 3D creativity.",
};

const AnimatedUnderlineTabs = () => {
  const [activeTab, setActiveTab] = useState("Design");
  return (
    <div>
      <div className="min-h-screen w-full flex flex-col justify-center items-center">
        <div className="flex flex-col md:flex-row  gap-10 text-2xl font-semibold ">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`relative pb-2 cursor-pointer tracking-tight ${
                activeTab === tab ? "text-white" : "text-zinc-500"
              }`}
            >
              {tab}
              {activeTab === tab && (
                <motion.div
                  layoutId="underline"
                  className="h-1 bg-white w-full absolute left-0 bottom-0"
                  transition={{ type: "spring", stiffness: 100, damping: 30 }}
                ></motion.div>
              )}
            </button>
          ))}
        </div>
        <div className="mt-24 md:mt-8 text-xl text-zinc-300">
          <AnimatePresence mode="wait">
            <motion.h2
              key={activeTab}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.5 }}
            >
              {Contents[activeTab]}
            </motion.h2>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default AnimatedUnderlineTabs;
