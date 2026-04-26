import React from 'react';
import ImageSlider from '../src/components/ImageSlider';

/**
 * Example 1: Basic Horizontal Slider
 * Simple horizontal image slider with default settings
 */
export const BasicHorizontalSlider = () => (
  <div style={{ padding: '20px' }}>
    <h2>Basic Horizontal Slider</h2>
    <ImageSlider
      imagePath="/images/slider/"
      imageName="img"
      totalImages={5}
      width="800px"
      height="400px"
    />
  </div>
);

/**
 * Example 2: Vertical Slider with Auto-scroll
 * Vertical slider that auto-scrolls on mount
 */
export const VerticalAutoSlider = () => (
  <div style={{ padding: '20px' }}>
    <h2>Vertical Slider with Auto-scroll</h2>
    <ImageSlider
      imagePath="/images/gallery/"
      imageName="photo"
      imageExtension="png"
      totalImages={4}
      direction="vertical"
      autoScrollOnStart={true}
      autoScrollDuration={3}
      width="500px"
      height="600px"
    />
  </div>
);

/**
 * Example 3: Slider with Overlay Content
 * Slider with text overlay and call-to-action button
 */
export const SliderWithOverlay = () => (
  <div style={{ padding: '20px' }}>
    <h2>Slider with Overlay</h2>
    <ImageSlider
      imagePath="/images/hero/"
      imageName="slide"
      totalImages={3}
      width="100%"
      height="500px"
      overlay={
        <div style={{
          color: 'white',
          textAlign: 'center',
          background: 'rgba(0,0,0,0.5)',
          padding: '40px',
          borderRadius: '8px',
        }}>
          <h1 style={{ fontSize: '48px', marginBottom: '20px' }}>Welcome to Our Site</h1>
          <p style={{ fontSize: '24px', marginBottom: '30px' }}>Discover amazing features</p>
          <button style={{
            padding: '15px 40px',
            fontSize: '18px',
            background: '#007bff',
            color: 'white',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer',
            pointerEvents: 'auto',
          }}>
            Get Started
          </button>
        </div>
      }
    />
  </div>
);

/**
 * Example 4: Slider Inside a Card
 * Demonstrates using the slider within a card component
 */
export const SliderInCard = () => (
  <div style={{ padding: '20px' }}>
    <h2>Slider Inside Card</h2>
    <div style={{
      maxWidth: '600px',
      margin: '0 auto',
      background: 'white',
      borderRadius: '12px',
      boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
      overflow: 'hidden',
    }}>
      <ImageSlider
        imagePath="/images/products/"
        imageName="product"
        totalImages={6}
        width="100%"
        height="350px"
      />
      <div style={{ padding: '24px' }}>
        <h3 style={{ margin: '0 0 12px 0', fontSize: '24px' }}>Product Showcase</h3>
        <p style={{ margin: '0 0 16px 0', color: '#666' }}>
          Scroll through our product images to see different angles and features.
        </p>
        <div style={{ display: 'flex', gap: '12px' }}>
          <button style={{
            padding: '10px 20px',
            background: '#28a745',
            color: 'white',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer',
          }}>
            Buy Now
          </button>
          <button style={{
            padding: '10px 20px',
            background: '#6c757d',
            color: 'white',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer',
          }}>
            Learn More
          </button>
        </div>
      </div>
    </div>
  </div>
);

/**
 * Example 5: Full-Width Hero Slider
 * Full-width slider with gradient overlay and content
 */
export const FullWidthHeroSlider = () => (
  <div style={{ position: 'relative' }}>
    <ImageSlider
      imagePath="/images/hero/"
      imageName="banner"
      totalImages={4}
      width="100%"
      height="600px"
      autoScrollOnStart={true}
      autoScrollDuration={4}
      overlay={
        <div style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          background: 'linear-gradient(to top, rgba(0,0,0,0.8), transparent)',
          padding: '60px 40px 40px',
          color: 'white',
        }}>
          <h1 style={{ fontSize: '56px', margin: '0 0 20px 0' }}>Explore the World</h1>
          <p style={{ fontSize: '24px', margin: '0 0 30px 0', maxWidth: '600px' }}>
            Journey through breathtaking landscapes and unforgettable experiences
          </p>
        </div>
      }
    />
  </div>
);

/**
 * Example 6: Custom Styled Slider with Children
 * Slider with additional content rendered below
 */
export const CustomStyledSlider = () => (
  <div style={{ padding: '20px' }}>
    <h2>Custom Styled Slider</h2>
    <ImageSlider
      imagePath="/images/portfolio/"
      imageName="project"
      imageExtension="jpeg"
      totalImages={8}
      direction="horizontal"
      width="900px"
      height="450px"
      className="custom-slider"
      style={{
        borderRadius: '16px',
        boxShadow: '0 8px 32px rgba(0,0,0,0.15)',
        border: '3px solid #fff',
      }}
    >
      <div style={{
        padding: '20px',
        background: '#f8f9fa',
        textAlign: 'center',
      }}>
        <h3>Our Portfolio</h3>
        <p>Scroll horizontally to view all projects</p>
      </div>
    </ImageSlider>
  </div>
);

/**
 * Example 7: Multiple Sliders on Page
 * Demonstrates multiple independent sliders
 */
export const MultipleSliders = () => (
  <div style={{ padding: '20px' }}>
    <h2>Multiple Independent Sliders</h2>
    
    <div style={{ marginBottom: '40px' }}>
      <h3>Gallery Section</h3>
      <ImageSlider
        imagePath="/images/gallery/"
        imageName="pic"
        totalImages={4}
        width="100%"
        height="300px"
      />
    </div>

    <div style={{ marginBottom: '40px' }}>
      <h3>Features Section</h3>
      <ImageSlider
        imagePath="/images/features/"
        imageName="feature"
        totalImages={3}
        direction="vertical"
        width="400px"
        height="400px"
        autoScrollOnStart={false}
      />
    </div>

    <div>
      <h3>Testimonials Section</h3>
      <ImageSlider
        imagePath="/images/testimonials/"
        imageName="testimonial"
        imageExtension="png"
        totalImages={5}
        width="600px"
        height="350px"
        overlay={
          <div style={{
            background: 'rgba(255,255,255,0.9)',
            padding: '30px',
            borderRadius: '8px',
            maxWidth: '400px',
          }}>
            <p style={{ fontSize: '18px', fontStyle: 'italic', margin: '0 0 15px 0' }}>
              "Amazing product! Highly recommended."
            </p>
            <p style={{ fontWeight: 'bold', margin: 0 }}>- Happy Customer</p>
          </div>
        }
      />
    </div>
  </div>
);

// Export all examples as named exports
export default {
  BasicHorizontalSlider,
  VerticalAutoSlider,
  SliderWithOverlay,
  SliderInCard,
  FullWidthHeroSlider,
  CustomStyledSlider,
  MultipleSliders,
};
