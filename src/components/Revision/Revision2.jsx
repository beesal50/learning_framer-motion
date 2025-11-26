import { AnimatePresence, motion, spring } from "motion/react";
import { useState } from "react";

const tabs = [
  { id: 1, label: "Home", content: "🏠 Welcome to the homepage!" },
  { id: 2, label: "Services", content: "🛠️ Here are our services." },
  { id: 3, label: "Contact", content: "📞 Reach us anytime!" },
];

const Revision2 = () => {
  const [activeTab, setActiveTab] = useState("Home");
  const tabContent = tabs.find((t) => t.label === activeTab)?.content;
  return (
    <div>
      <div className="min-h-screen w-full flex flex-col gap-10 justify-center items-center ">
        <div className="flex gap-10">
          {tabs.map((tab) => (
            <div key={tab.id} className="relative pb-2">
              <button
                onClick={() => setActiveTab(tab.label)}
                className={`text-xl cursor-pointer ${
                  activeTab === tab.label ? "text-green-700" : "text-gray-700"
                }`}
              >
                {tab.label}
                <div>
                  {activeTab === tab.label && (
                    <motion.div
                      layoutId="underline"
                      className="w-full h-1 absolute bottom-0 left-0 bg-white"
                      transition={{
                        type: "spring",
                        damping: 20,
                        stiffness: 700,
                      }}
                    ></motion.div>
                  )}
                </div>
              </button>
            </div>
          ))}
        </div>
        <div>
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, x: 80 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -80 }}
              transition={{ duration: 0.4 }}
            >
              <h2 className="text-2xl">{tabContent}</h2>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default Revision2;
