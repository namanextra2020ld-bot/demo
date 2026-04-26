# React Image Slider Component

A modular, resizable image slider component built with React and Framer Motion. Perfect for creating scrollable image galleries that can be used within cards or as standalone components.

## Features

- ✅ **Modular & Reusable**: Easy to integrate into any React project
- ✅ **Resizable**: Customizable width and height
- ✅ **Direction Control**: Horizontal or vertical scrolling
- ✅ **Auto-scroll Option**: Automatically scroll through images on mount
- ✅ **Overlay Support**: Add text, buttons, or any content on top
- ✅ **Card Compatible**: Works great inside cards or as full-width heroes
- ✅ **Smooth Animations**: Powered by Framer Motion
- ✅ **Image Sequence**: Supports named image sequences (img1, img2, img3...)

## Installation

```bash
npm install react react-dom framer-motion
```

## Usage

### Basic Example

```jsx
import ImageSlider from './src/components/ImageSlider';

function App() {
  return (
    <ImageSlider
      imagePath="/images/slider/"
      imageName="img"
      totalImages={5}
      width="800px"
      height="400px"
    />
  );
}
```

### With Auto-scroll

```jsx
<ImageSlider
  imagePath="/images/gallery/"
  imageName="photo"
  totalImages={4}
  direction="vertical"
  autoScrollOnStart={true}
  autoScrollDuration={3}
  width="500px"
  height="600px"
/>
```

### With Overlay Content

```jsx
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
    }}>
      <h1>Welcome to Our Site</h1>
      <button>Get Started</button>
    </div>
  }
/>
```

### Inside a Card

```jsx
<div style={{
  maxWidth: '600px',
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
    <h3>Product Showcase</h3>
    <p>Scroll through our product images</p>
  </div>
</div>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `imagePath` | string | required | Base path for images (e.g., `/images/slider/`) |
| `imageName` | string | required | Base name for images (e.g., `img` for img1.jpg, img2.jpg) |
| `imageExtension` | string | `'jpg'` | Image file extension (jpg, png, jpeg, etc.) |
| `totalImages` | number | required | Total number of images in the sequence |
| `direction` | `'horizontal'` \| `'vertical'` | `'horizontal'` | Slider scroll direction |
| `autoScrollOnStart` | boolean | `false` | Auto-scroll to end on mount |
| `autoScrollDuration` | number | `2` | Duration of auto-scroll animation (seconds) |
| `overlay` | ReactNode | `null` | Content to overlay on top of slider |
| `children` | ReactNode | `null` | Additional content rendered alongside slider |
| `width` | string | `'100%'` | Slider width (any CSS value) |
| `height` | string | `'400px'` | Slider height (any CSS value) |
| `className` | string | `''` | Additional CSS classes |
| `style` | object | `{}` | Additional inline styles |

## Image Naming Convention

Images should follow a sequential naming pattern:

```
{imagePath}{imageName}1.{extension}
{imagePath}{imageName}2.{extension}
{imagePath}{imageName}3.{extension}
...
```

**Examples:**
- `/images/slider/img1.jpg`, `/images/slider/img2.jpg`, `/images/slider/img3.jpg`
- `/assets/photos/photo1.png`, `/assets/photos/photo2.png`
- `/gallery/project1.jpeg`, `/gallery/project2.jpeg`

## Examples

See the `examples/SliderExamples.jsx` file for complete working examples including:

1. **BasicHorizontalSlider** - Simple horizontal slider
2. **VerticalAutoSlider** - Vertical slider with auto-scroll
3. **SliderWithOverlay** - Slider with text and button overlay
4. **SliderInCard** - Slider embedded in a card component
5. **FullWidthHeroSlider** - Full-width hero section
6. **CustomStyledSlider** - Custom styled with additional content
7. **MultipleSliders** - Multiple independent sliders on one page

## File Structure

```
/workspace
├── src/
│   └── components/
│       └── ImageSlider/
│           ├── ImageSlider.jsx    # Main component
│           ├── ImageSlider.css    # Styles
│           └── index.js           # Exports
├── examples/
│   └── SliderExamples.jsx         # Usage examples
└── README.md                      # This file
```

## Customization

### CSS Styling

Import the CSS file in your project:

```jsx
import './src/components/ImageSlider/ImageSlider.css';
```

Or override styles using the `className` and `style` props:

```jsx
<ImageSlider
  className="my-custom-slider"
  style={{
    borderRadius: '16px',
    boxShadow: '0 8px 32px rgba(0,0,0,0.15)',
    border: '3px solid #fff',
  }}
  {...otherProps}
/>
```

## Browser Support

Works in all modern browsers that support:
- CSS Flexbox
- CSS Transforms
- ES6+ JavaScript

## License

ISC
