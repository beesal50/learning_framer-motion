import { motion, AnimatePresence } from "motion/react";
import { useState } from "react";

const tabs = ["Design", "Code", "3D"];

const contentMap = {
  Design: "This is the Design tab content.",
  Code: "Welcome to the Code section.",
  "3D": "Explore 3D visuals here.",
};

const AnimatedTabs = () => {
  const [activeTab, setActiveTab] = useState("Design");
  return (
    <div className="w-full h-screen flex flex-col items-center justify-center">
      <div className="flex gap-10 mb-10">
        {tabs.map((tab) => (
          <div key={tab}>
            <button
              onClick={() => setActiveTab(tab)}
              className={`border cursor-pointer px-4 py-2 bg-gray-800
              ${activeTab === tab ? "border-black" : " border-white"}`}
            >
              {tab}
            </button>
          </div>
        ))}
      </div>
      <div>
        <AnimatePresence mode="wait">
          <motion.h2
            key={activeTab}
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ duration: 0.5 }}
            className="text-center text-xl"
          >
            {contentMap[activeTab]}
          </motion.h2>
        </AnimatePresence>
      </div>
    </div>
  );
};

export default AnimatedTabs;
