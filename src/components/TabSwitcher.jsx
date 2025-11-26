import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";

const tabs = ["Profile", "Settings", "Info"];
const cards = {
  Profile: "👤 This is your profile.",
  Settings: "⚙️ Adjust your preferences here.",
  Info: "ℹ️ Learn more about this app.",
};

const TabSwitcher = () => {
  const [activeTab, setActiveTab] = useState("Profile");
  return (
    <div className="min-h-screen w-full flex flex-col flex-wrap justify-center items-center">
      <div className="flex  gap-8">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className="text-3xl relative cursor-pointer"
          >
            {tab}
            {activeTab === tab && (
              <motion.div
                layoutId="underline"
                className="absolute left-0 -bottom-2 w-full border-b-2 border-white"
                transition={{ type: "spring", stiffness: 100, damping: 30 }}
              ></motion.div>
            )}
          </button>
        ))}
      </div>
      <div>
        <AnimatePresence mode="wait">
          <motion.h2
            className="mt-16 text-3xl bg-green-700 px-8 py-18 rounded-xl"
            key={activeTab}
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -60 }}
            transition={{ duration: 0.5 }}
          >
            {cards[activeTab]}
          </motion.h2>
        </AnimatePresence>
      </div>
    </div>
  );
};

export default TabSwitcher;
