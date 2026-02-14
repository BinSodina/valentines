import { motion, useScroll, useTransform } from "framer-motion";
import { useState, useEffect } from "react";
import "./style.css";

function App() {
  const [heartCount, setHeartCount] = useState(0);
  const { scrollYProgress } = useScroll();

  // Parallax transforms for different layers
  const y1 = useTransform(scrollYProgress, [0, 1], [0, -200]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -400]);
  const y3 = useTransform(scrollYProgress, [0, 1], [0, -600]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  // Generate random hearts and stars for background
  const floatingParticles = Array.from({ length: 50 }, (_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    animationDelay: `${Math.random() * 8}s`,
    size: Math.random() * 2 + 1.5,
    duration: Math.random() * 10 + 12,
    type: Math.random() > 0.4 ? 'heart' : 'star',
  }));

  return (
    <div className="app">
      {/* Letter Popup Overlay */}
      {heartCount > 0 && (
        <>
          <motion.div
            className="letter-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={() => setHeartCount(0)}
          />
          <motion.div
            className="letter-popup"
            initial={{ scale: 0.5, opacity: 0, x: "-50%", y: "-50%" }}
            animate={{ scale: 1, opacity: 1, x: "-50%", y: "-50%" }}
            exit={{ scale: 0.5, opacity: 0, x: "-50%", y: "-50%" }}
            transition={{ duration: 0.5, ease: "backOut", delay: 0.2 }}
          >
            <motion.div
              className="letter-content"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.4 }}
            >
              <div className="letter-header">
                <span className="letter-emoji">❤️</span>
                <p className="letter-date">February 14, 2026</p>
              </div>

              <div className="letter-body">
                <p className="letter-greeting">Dear Bubu,</p>
                <p className="letter-text">
                  On this special day, I want you to know how much you mean to
                  me. Your kindness, your smile, and your presence make every
                  day brighter.
                </p>
                <p className="letter-text">
                  Thank you for being the amazing girlfriend that you are. May this
                  Valentine's Day bring you as much joy as you always bring to me
                </p>
                <p className="letter-signature">With love, ❤️</p>
                <p className="letter-from">Dudu</p>
              </div>
            </motion.div>
          </motion.div>
        </>
      )}

      {/* Floating hearts and stars background */}
      <div className="floating-hearts-container">
        {floatingParticles.map((particle) => (
          <motion.div
            key={particle.id}
            className={particle.type === 'heart' ? 'floating-heart' : 'floating-star'}
            style={{
              left: particle.left,
              fontSize: `${particle.size}rem`,
              animationDelay: particle.animationDelay,
              animationDuration: `${particle.duration}s`,
            }}
          >
            {particle.type === 'heart' ? '♥' : '✦'}
          </motion.div>
        ))}
      </div>

      {/* Hero Section */}
      <motion.section className="hero-section" style={{ opacity }}>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="hero-content"
        >
          <motion.h1
            animate={{
              scale: [1, 1.05, 1],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            Happy Valentine's Day Bubu 💝
          </motion.h1>
          <motion.p
            className="hero-subtitle"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 1 }}
          >
            You are a cutie pie!
          </motion.p>
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="scroll-indicator"
          >
         
          </motion.div>
        </motion.div>
      </motion.section>

      {/* Animated Letter Section */}
      <motion.section className="interactive-section">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: false, amount: 0.5 }}
          transition={{ duration: 0.6 }}
          className="letter-container"
        >
          <motion.h2
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: false }}
            transition={{ delay: 0.2 }}
            className="letter-title"
          >
            A Letter For You 💌
          </motion.h2>

          <motion.div
            className="envelope-wrapper"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ delay: 0.4 }}
          >
            <motion.div
              className="envelope"
              whileHover={{ scale: 1.02 }}
              onClick={() => setHeartCount(heartCount === 0 ? 1 : 0)}
            >
              {/* Envelope flap */}
              <motion.div
                className="envelope-flap"
                animate={{
                  rotateX: heartCount > 0 ? -170 : 0,
                  z: heartCount > 0 ? 50 : 0,
                }}
                transition={{ duration: 0.7, ease: "easeInOut" }}
              />

              {/* Envelope body */}
              <div className="envelope-body" />
            </motion.div>

            <motion.p
              className="letter-instruction"
              animate={{ opacity: [0.7, 1, 0.7] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              {heartCount === 0
                ? "Click the envelope to open 💌"
                : "Click again to close"}
            </motion.p>
          </motion.div>
        </motion.div>
      </motion.section>

      {/* Parallax Message Section */}
      <section className="parallax-section">
        {/* Floating particles for parallax section */}
        <div className="parallax-particles">
          {Array.from({ length: 30 }, (_, i) => ({
            id: i,
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 5}s`,
            size: Math.random() * 1.5 + 1,
            duration: Math.random() * 8 + 10,
            type: Math.random() > 0.5 ? 'heart' : 'star',
          })).map((particle) => (
            <motion.div
              key={particle.id}
              className={particle.type === 'heart' ? 'parallax-heart' : 'parallax-star'}
              style={{
                left: particle.left,
                top: particle.top,
                fontSize: `${particle.size}rem`,
                animationDelay: particle.animationDelay,
                animationDuration: `${particle.duration}s`,
              }}
            >
              {particle.type === 'heart' ? '♥' : '✦'}
            </motion.div>
          ))}
        </div>
        
        <motion.div className="parallax-layer layer-1" style={{ y: y1 }}>
          <motion.div
            initial={{ opacity: 0, x: -100 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.5 }}
            transition={{ duration: 0.8 }}
            className="message-card"
          >
            <span className="card-emoji">💕</span>
            <h3>You are the definition of love</h3>
            <p>Every moment with you is special</p>
          </motion.div>
        </motion.div>

        <motion.div className="parallax-layer layer-2" style={{ y: y2 }}>
          <motion.div
            initial={{ opacity: 0, x: 100 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.5 }}
            transition={{ duration: 0.8 }}
            className="message-card"
          >
            <span className="card-emoji">🌹</span>
            <h3>Your smiles shine through any darkness</h3>
            <p>Your presence brightens my day</p>
          </motion.div>
        </motion.div>

        <motion.div className="parallax-layer layer-3" style={{ y: y3 }}>
          <motion.div
            initial={{ opacity: 0, x: -100 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.5 }}
            transition={{ duration: 0.8 }}
            className="message-card"
          >
            <span className="card-emoji">💖</span>
            <h3>I am forever grateful</h3>
            <p>For all the love you give</p>
          </motion.div>
        </motion.div>
      </section>

      {/* Final Section */}
      <motion.section className="final-section">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.5 }}
          transition={{ duration: 1 }}
          className="final-content"
        >
          <motion.div
            animate={{
              rotate: [0, 5, -5, 0],
              scale: [1, 1.1, 1],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="final-heart"
          >
            ❤️
          </motion.div>
          <h2>Happy Valentine's Day!</h2>
          <p>Till death do us part</p>
          
          {/* Digital Flower */}
          <motion.div 
            className="digital-flower"
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: false, amount: 0.5 }}
            transition={{ duration: 1, delay: 0.5 }}
          >
            <svg width="300" height="300" viewBox="0 0 200 200">
              {/* Petals */}
              {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
                <g key={i} transform={`rotate(${i * 45} 100 100)`}>
                  <motion.ellipse
                    cx="100"
                    cy="60"
                    rx="20"
                    ry="40"
                    fill="#ff6b9d"
                    opacity="0.8"
                    animate={{
                      scale: [1, 1.1, 1],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: i * 0.1,
                    }}
                  />
                </g>
              ))}
              
              {/* Center circle */}
              <motion.circle
                cx="100"
                cy="100"
                r="25"
                fill="#ffeb3b"
                animate={{
                  scale: [1, 1.15, 1],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
              
              {/* Center details */}
              {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((i) => (
                <circle
                  key={`dot-${i}`}
                  cx={100 + Math.cos((i * 30 * Math.PI) / 180) * 15}
                  cy={100 + Math.sin((i * 30 * Math.PI) / 180) * 15}
                  r="2"
                  fill="#ff9800"
                  opacity="0.7"
                />
              ))}
            </svg>
            
            {/* Stem */}
            <motion.div 
              className="flower-stem"
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: false }}
              transition={{ duration: 1, delay: 0.3 }}
            />
            
            {/* Leaves */}
            <motion.div 
              className="flower-leaf left"
              initial={{ scale: 0, rotate: -45 }}
              whileInView={{ scale: 1, rotate: -45 }}
              viewport={{ once: false }}
              transition={{ duration: 0.8, delay: 0.6 }}
            />
            <motion.div 
              className="flower-leaf right"
              initial={{ scale: 0, rotate: 45 }}
              whileInView={{ scale: 1, rotate: 45 }}
              viewport={{ once: false }}
              transition={{ duration: 0.8, delay: 0.7 }}
            />
          </motion.div>
          
          <motion.p
            className="flower-message"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: false }}
            transition={{ delay: 1.5 }}
          >
            This flower will never wilts 🌸
          </motion.p>
        </motion.div>
      </motion.section>
    </div>
  );
}

export default App;
