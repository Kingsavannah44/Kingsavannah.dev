# 3D Portfolio

A modern, interactive 3D portfolio website built with React, Three.js, and Tailwind CSS.

## 🚀 Features

- **3D Interactive Elements**: Computer models, floating tech balls, Earth globe, and animated stars
- **Responsive Design**: Optimized for all device sizes
- **Modern UI/UX**: Clean, professional design with smooth animations
- **Performance Optimized**: Efficient 3D rendering and lazy loading
- **Accessible**: Keyboard navigation and screen reader friendly

## 🛠️ Tech Stack

- **Frontend**: React 18, Vite
- **3D Graphics**: Three.js, React Three Fiber
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Email**: EmailJS
- **Deployment**: Vercel/Netlify ready

## 📁 Project Structure

```
src/
├── assets/                 # Static assets
│   ├── company/           # Company logos
│   ├── tech/              # Technology icons
│   └── index.js           # Asset exports
├── components/            # React components
│   ├── canvas/            # 3D canvas components
│   │   ├── Ball.jsx       # Tech stack 3D balls
│   │   ├── Computers.jsx  # Hero section computer
│   │   ├── Earth.jsx      # Contact section globe
│   │   ├── Stars.jsx      # Background stars
│   │   └── index.js       # Canvas exports
│   ├── About.jsx          # About section
│   ├── Contact.jsx        # Contact form
│   ├── Experience.jsx     # Work experience
│   ├── Feedbacks.jsx      # Testimonials
│   ├── Hero.jsx           # Hero section
│   ├── Loader.jsx         # Loading component
│   ├── Navbar.jsx         # Navigation
│   ├── Tech.jsx           # Technology stack
│   ├── Works.jsx          # Projects showcase
│   └── index.js           # Component exports
├── constants/             # Static data
│   └── index.js           # App constants
├── hoc/                   # Higher-order components
│   ├── SectionWrapper.jsx # Section wrapper HOC
│   └── index.js           # HOC exports
├── utils/                 # Utility functions
│   └── motion.js          # Animation variants
├── App.jsx                # Main app component
├── index.css              # Global styles
├── main.jsx               # App entry point
└── styles.js              # Tailwind style configs
```

## 🎨 Styling Architecture

### CSS Organization
- **Global Styles**: Base styles, scrollbar, and utility classes
- **Background Gradients**: Reusable gradient classes
- **Text Gradients**: Animated text effects
- **Loading Animations**: Canvas loader animations

### Tailwind Configuration
- **Custom Colors**: Brand color palette
- **Custom Shadows**: Card and glow effects
- **Custom Breakpoints**: Mobile-first responsive design
- **Background Images**: Hero pattern and textures

## 🚀 Getting Started

### Prerequisites
- Node.js 16+ 
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd MY-PORTFOLIO
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Build for production**
   ```bash
   npm run build
   ```

## 📝 Configuration

### Environment Variables
Create a `.env` file in the root directory:

```env
VITE_APP_EMAILJS_SERVICE_ID=your_service_id
VITE_APP_EMAILJS_TEMPLATE_ID=your_template_id
VITE_APP_EMAILJS_PUBLIC_KEY=your_public_key
```

### Customization

1. **Personal Information**: Update `src/constants/index.js`
2. **Assets**: Replace images in `src/assets/`
3. **Colors**: Modify `tailwind.config.cjs`
4. **Styles**: Update `src/styles.js` and `src/index.css`

## 🎯 Performance Optimization

- **Code Splitting**: Lazy loading of 3D components
- **Asset Optimization**: Compressed images and models
- **Bundle Analysis**: Vite bundle analyzer
- **3D Optimization**: LOD (Level of Detail) for 3D models

## 📱 Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 📄 License

This project is licensed under the BIKS SOFTWARES License.

## 🙏 Acknowledgments

- Three.js community for 3D graphics
- React Three Fiber for React integration
- Tailwind CSS for styling system
- Framer Motion for animations