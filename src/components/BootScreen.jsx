import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export default function BootScreen({ onBootComplete }) {
  const [bootText, setBootText] = useState([]);
  const [showPrompt, setShowPrompt] = useState(false);
  const [isBooting, setIsBooting] = useState(false);

  const bootSequence = [
    "COGNITIVE_OS v1.0.0",
    "Initializing systems...",
    "Mounting /dev/sda1...",
    "Loading drivers... OK",
    "Establishing neural link... OK",
    "Bypassing mainframe security... SUCCESS",
    "System Ready."
  ];

  useEffect(() => {
    let delay = 0;
    bootSequence.forEach((text, index) => {
      delay += Math.random() * 300 + 200; // Random delay for realism
      setTimeout(() => {
        setBootText((prev) => [...prev, text]);
        if (index === bootSequence.length - 1) {
          setTimeout(() => setShowPrompt(true), 800);
        }
      }, delay);
    });
  }, []);

  const handleBoot = () => {
    setIsBooting(true);
    // Play sound logic could go here
    setTimeout(() => {
      onBootComplete();
    }, 1500);
  };

  return (
    <div className="flex flex-col h-full w-full justify-center items-center text-neon-green">
      {!isBooting ? (
        <div className="w-full max-w-2xl h-96 flex flex-col justify-end p-4">
          <div className="flex flex-col space-y-2 mb-8 h-full justify-end overflow-hidden">
            {bootText.map((line, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ ease: "steps(4)", duration: 0.2 }}
                className="text-glow text-sm md:text-lg"
              >
                &gt; {line}
              </motion.div>
            ))}
          </div>

          {showPrompt && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 1, 0] }}
              transition={{ repeat: Infinity, duration: 1.2, ease: "steps(2)" }}
              className="text-center font-press-start text-xl md:text-3xl mt-12 cursor-pointer text-glow hover:text-cyber-pink transition-colors"
              onClick={handleBoot}
            >
              PRESS START / INSERT COIN
            </motion.div>
          )}
        </div>
      ) : (
        <motion.div 
          initial={{ scale: 1 }}
          animate={{ scale: [1, 1.05, 0], opacity: [1, 0] }}
          transition={{ duration: 1.5, ease: "steps(10)" }}
          className="font-press-start text-2xl text-cyber-pink text-glow"
        >
          [ SYSTEM BOOTING ]
        </motion.div>
      )}
    </div>
  );
}
