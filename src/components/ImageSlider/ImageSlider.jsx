import React, { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform, useSpring, animate } from 'framer-motion';

/**
 * ImageSlider Component
 * 
 * A modular, resizable image slider with scroll-based animations using Framer Motion.
 * 
 * @param {Object} props
 * @param {string} props.imagePath - Base path for images (e.g., "/images/slider/")
 * @param {string} props.imageName - Base name for images (e.g., "img" for img1.jpg, img2.jpg)
 * @param {string} [props.imageExtension="jpg"] - Image file extension
 * @param {number} props.totalImages - Total number of images in sequence
 * @param {"horizontal" | "vertical"} [props.direction="horizontal"] - Slider direction
 * @param {boolean} [props.autoScrollOnStart=false] - If true, auto-scrolls to complete animation on start
 * @param {number} [props.autoScrollDuration=2] - Duration for auto-scroll animation in seconds
 * @param {React.ReactNode} [props.overlay] - Overlay content (text, buttons, etc.)
 * @param {React.ReactNode} [props.children] - Additional content to render alongside slider
 * @param {string} [props.width="100%"] - Slider width (CSS value)
 * @param {string} [props.height="400px"] - Slider height (CSS value)
 * @param {string} [props.className=""] - Additional CSS classes
 * @param {Object} [props.style={}] - Additional inline styles
 */
const ImageSlider = ({
  imagePath,
  imageName,
  imageExtension = 'jpg',
  totalImages,
  direction = 'horizontal',
  autoScrollOnStart = false,
  autoScrollDuration = 2,
  overlay,
  children,
  width = '100%',
  height = '400px',
  className = '',
  style = {},
}) => {
  const containerRef = useRef(null);
  const [isAutoScrolling, setIsAutoScrolling] = useState(autoScrollOnStart);

  // Generate image URLs
  const images = Array.from({ length: totalImages }, (_, i) => ({
    id: i + 1,
    src: `${imagePath}${imageName}${i + 1}.${imageExtension}`,
  }));

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  // Smooth the scroll progress
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  // Calculate transform based on direction
  const maxTranslate = -(totalImages - 1) * 100;
  
  const transformValue = useTransform(
    smoothProgress,
    [0, 1],
    direction === 'horizontal' ? [0, maxTranslate] : [0, maxTranslate]
  );

  // Auto-scroll functionality
  useEffect(() => {
    if (autoScrollOnStart && containerRef.current) {
      setIsAutoScrolling(true);
      
      const targetValue = direction === 'horizontal' 
        ? containerRef.current.scrollWidth - containerRef.current.clientWidth
        : containerRef.current.scrollHeight - containerRef.current.clientHeight;

      animate(0, targetValue, {
        duration: autoScrollDuration,
        ease: 'easeInOut',
        onUpdate: (value) => {
          if (direction === 'horizontal') {
            containerRef.current.scrollLeft = value;
          } else {
            containerRef.current.scrollTop = value;
          }
        },
        onComplete: () => {
          setIsAutoScrolling(false);
        },
      });
    }
  }, [autoScrollOnStart, autoScrollDuration, direction]);

  const containerStyle = {
    width,
    height,
    overflow: 'hidden',
    position: 'relative',
    ...style,
  };

  const trackStyle = {
    display: 'flex',
    flexDirection: direction === 'horizontal' ? 'row' : 'column',
    width: direction === 'horizontal' ? `${totalImages * 100}%` : '100%',
    height: direction === 'horizontal' ? '100%' : `${totalImages * 100}%`,
  };

  const slideStyle = {
    width: direction === 'horizontal' ? `${100 / totalImages}%` : '100%',
    height: direction === 'horizontal' ? '100%' : `${100 / totalImages}%`,
    flexShrink: 0,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  };

  return (
    <div 
      ref={containerRef}
      className={`image-slider-container ${className}`}
      style={containerStyle}
    >
      <motion.div style={trackStyle}>
        {images.map((image) => (
          <div key={image.id} style={slideStyle}>
            <img
              src={image.src}
              alt={`Slide ${image.id}`}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                display: 'block',
              }}
              loading="lazy"
            />
          </div>
        ))}
      </motion.div>

      {/* Overlay Content */}
      {overlay && (
        <div className="image-slider-overlay" style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          pointerEvents: 'none',
          zIndex: 10,
        }}>
          {overlay}
        </div>
      )}

      {/* Additional Children Content */}
      {children && (
        <div className="image-slider-content" style={{
          position: 'relative',
          zIndex: 5,
        }}>
          {children}
        </div>
      )}
    </div>
  );
};

export default ImageSlider;
