import React from 'react';
import { motion } from 'framer-motion';

const Loader = () => {
  return (
    <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '400px' }}>
      <motion.div
        animate={{
          rotate: 360,
          borderRadius: ["20%", "50%", "50%", "20%"],
        }}
        transition={{
          repeat: Infinity,
          duration: 1.5,
          ease: "linear"
        }}
        style={{
          width: '50px',
          height: '50px',
          background: 'var(--primary-gradient)',
        }}
      />
    </div>
  );
};

export default Loader;
