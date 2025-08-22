import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Building, Hammer, Palette, Home, CheckCircle } from 'lucide-react';

const ConstructionAnimation: React.FC = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [isComplete, setIsComplete] = useState(false);

  const steps = [
    { icon: Building, title: 'Foundation', color: 'text-gray-600' },
    { icon: Hammer, title: 'Construction', color: 'text-orange-500' },
    { icon: Palette, title: 'Interior Design', color: 'text-purple-500' },
    { icon: Home, title: 'Dream Home', color: 'text-green-500' },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentStep((prev) => {
        if (prev < steps.length - 1) {
          return prev + 1;
        } else {
          setIsComplete(true);
          return prev;
        }
      });
    }, 1500);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative w-full h-96 flex items-center justify-center">
      <div className="relative">
        {/* Construction Site Base */}
        <motion.div
          className="w-80 h-60 bg-gradient-to-b from-gray-200 to-gray-400 dark:from-gray-700 dark:to-gray-800 rounded-lg relative overflow-hidden"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          {/* Foundation Layer */}
          <motion.div
            className="absolute bottom-0 w-full h-16 bg-gradient-to-t from-yellow-600 to-yellow-500"
            initial={{ height: 0 }}
            animate={{ height: currentStep >= 0 ? '4rem' : 0 }}
            transition={{ duration: 1, delay: 0.5 }}
          />

          {/* Building Structure */}
          <motion.div
            className="absolute bottom-16 left-1/2 transform -translate-x-1/2"
            initial={{ opacity: 0 }}
            animate={{ opacity: currentStep >= 1 ? 1 : 0 }}
            transition={{ duration: 1, delay: 1 }}
          >
            <div className="w-32 h-32 bg-gradient-to-t from-gray-600 to-gray-500 relative">
              {/* Building details */}
              <div className="absolute inset-4 grid grid-cols-3 gap-1">
                {Array.from({ length: 9 }).map((_, i) => (
                  <motion.div
                    key={i}
                    className="bg-blue-400 dark:bg-blue-500 rounded-sm"
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ 
                      opacity: currentStep >= 1 ? 1 : 0,
                      scale: currentStep >= 1 ? 1 : 0 
                    }}
                    transition={{ duration: 0.3, delay: 1.2 + i * 0.1 }}
                  />
                ))}
              </div>
            </div>
          </motion.div>

          {/* Interior Design Elements */}
          <AnimatePresence>
            {currentStep >= 2 && (
              <motion.div
                className="absolute inset-0 flex items-center justify-center"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 1, delay: 2.5 }}
              >
                <div className="relative">
                  {/* Decorative elements */}
                  <motion.div
                    className="w-6 h-6 bg-pink-500 rounded-full absolute -top-8 -left-8"
                    animate={{ 
                      rotate: 360,
                      scale: [1, 1.2, 1]
                    }}
                    transition={{ 
                      duration: 2, 
                      repeat: Infinity,
                      ease: 'easeInOut'
                    }}
                  />
                  <motion.div
                    className="w-4 h-4 bg-green-500 rounded-full absolute -top-6 right-6"
                    animate={{ 
                      y: [-5, 5, -5],
                      scale: [1, 1.1, 1]
                    }}
                    transition={{ 
                      duration: 1.5, 
                      repeat: Infinity,
                      ease: 'easeInOut'
                    }}
                  />
                  <motion.div
                    className="w-5 h-5 bg-purple-500 rounded-full absolute bottom-4 -left-6"
                    animate={{ 
                      x: [-3, 3, -3],
                      rotate: [0, 180, 360]
                    }}
                    transition={{ 
                      duration: 2.5, 
                      repeat: Infinity,
                      ease: 'easeInOut'
                    }}
                  />
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Completion Effect */}
          <AnimatePresence>
            {isComplete && (
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-amber-400/20 to-amber-600/20 flex items-center justify-center"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5, delay: 3.5 }}
              >
                <motion.div
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ duration: 0.8, delay: 4, type: 'spring' }}
                >
                  <CheckCircle className="w-16 h-16 text-green-500" />
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Step Indicators */}
        <div className="absolute -bottom-16 left-1/2 transform -translate-x-1/2 flex space-x-8">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              className="flex flex-col items-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ 
                opacity: currentStep >= index ? 1 : 0.3,
                y: 0,
                scale: currentStep === index ? 1.1 : 1
              }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
            >
              <div className={`p-3 rounded-full bg-white dark:bg-gray-800 shadow-lg ${
                currentStep >= index ? step.color : 'text-gray-400'
              }`}>
                <step.icon size={24} />
              </div>
              <span className="text-sm font-medium mt-2 text-gray-700 dark:text-gray-300">
                {step.title}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ConstructionAnimation;