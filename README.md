# Modern Portfolio Website

A sophisticated, minimal portfolio website with a grey and black color scheme, featuring smooth animations, 3D graphics, and light/dark mode toggle.

## ✨ Features

- **Modern Design**: Clean, elegant typography and refined professional layout
- **Color Scheme**: Minimal grey and black palette with subtle accents
- **Dark Mode**: Smooth transitions between light and dark themes with persistent preference
- **3D Graphics**: Interactive animated 3D model in hero section using Three.js
- **Smooth Animations**: Framer Motion powered entrance and scroll animations
- **Responsive Design**: Fully responsive across mobile, tablet, and desktop
- **Performance**: Optimized build with code splitting and lazy loading

## 🎨 Design System

### Color Palette

**Light Mode:**
- Background: `#f9f9f9` / `#ffffff`
- Text: `#1a1a1a` / `#666666`
- Accent: `#333333`
- Border: `#e0e0e0`

**Dark Mode:**
- Background: `#121212` / `#1f1f1f`
- Text: `#eaeaea` / `#a0a0a0`
- Accent: `#444444`
- Border: `#2a2a2a`

### Sections

1. **Hero** - Animated 3D model with call-to-action buttons
2. **About** - Personal introduction with statistics cards
3. **Projects** - Grid of project cards with hover animations
4. **Skills** - Categorized skill tags with interactive hover effects
5. **Contact** - Contact form and social links
6. **Footer** - Minimal footer with social links

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 🎭 3D Model Setup

The hero section features an animated 3D model. To add your own:

1. Download a `.glb` or `.gltf` model from:
   - [Sketchfab](https://sketchfab.com/feed)
   - [Mixamo](https://www.mixamo.com/)
   - [Poly Haven](https://polyhaven.com/models)

2. Place the model in `/public/models/character.glb`

3. The component will automatically load and animate it

**Note:** If no model is found, a simple geometric shape displays as a fallback.

## 🛠 Tech Stack

- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite
- **3D Graphics**: Three.js + React Three Fiber + Drei
- **Animations**: Framer Motion
- **Styling**: CSS with CSS Variables for theming

## 📁 Project Structure

```
portfolio/
├── src/
│   ├── components/       # React components
│   │   ├── Navigation.tsx
│   │   ├── Hero.tsx
│   │   ├── About.tsx
│   │   ├── Projects.tsx
│   │   ├── Skills.tsx
│   │   ├── Contact.tsx
│   │   └── Footer.tsx
│   ├── context/         # React context (Theme)
│   │   └── ThemeContext.tsx
│   ├── styles/          # Component styles
│   │   ├── Navigation.css
│   │   ├── Hero.css
│   │   ├── About.css
│   │   ├── Projects.css
│   │   ├── Skills.css
│   │   ├── Contact.css
│   │   └── Footer.css
│   ├── App.tsx          # Main app component
│   ├── main.tsx         # Entry point
│   └── index.css        # Global styles
├── public/
│   └── models/          # 3D model files
└── package.json
```

## 🎯 Customization

### Update Content

1. **Personal Information**: Edit `src/components/About.tsx`, `Contact.tsx`, and `Footer.tsx`
2. **Projects**: Modify the projects array in `src/components/Projects.tsx`
3. **Skills**: Update skills array in `src/components/Skills.tsx`
4. **Hero Text**: Edit `src/components/Hero.tsx`

### Modify Colors

Update CSS variables in `src/index.css`:

```css
:root {
  --bg-primary: #f9f9f9;
  --text-primary: #1a1a1a;
  /* ... more variables */
}

[data-theme='dark'] {
  --bg-primary: #121212;
  --text-primary: #eaeaea;
  /* ... more variables */
}
```

### Adjust Animations

Modify Framer Motion animation properties in component files:
- Adjust `duration` for speed
- Change `initial` and `animate` values for different effects
- Modify `transition` types (`spring`, `tween`, etc.)

## 📱 Responsive Breakpoints

- **Mobile**: < 768px
- **Tablet**: 768px - 968px
- **Desktop**: > 968px

## 🌐 Deployment

The built site can be deployed to any static hosting service:

```bash
npm run build
```

Deploy the `dist` folder to:
- Vercel
- Netlify
- GitHub Pages
- AWS S3
- Cloudflare Pages

## 📄 License

MIT License - feel free to use this template for your own portfolio!

## 🙏 Acknowledgments

- Images from [Unsplash](https://unsplash.com/)
- Icons: Emoji (can be replaced with icon libraries)
- Inspired by modern portfolio designs

## 💡 Tips

- Replace placeholder images with your actual project screenshots
- Add your real contact information and social links
- Customize the 3D model to match your personal brand
- Update meta tags in `index.html` for SEO
- Add Google Analytics or similar for tracking

---

**Built with ❤️ using React, Three.js, and Framer Motion**
