# Shalem Kodali - Professional Portfolio

A modern, responsive portfolio website showcasing my skills, experience, and projects in Information Systems, Data Analytics, and Software Development.

## 🚀 Features

- **Responsive Design**: Optimized for all devices (desktop, tablet, mobile)
- **Modern UI/UX**: Clean, professional design with smooth animations
- **Interactive Components**: Dynamic navigation, skill progress bars, and contact form
- **Performance Optimized**: Fast loading times and smooth scrolling
- **SEO Friendly**: Proper meta tags and semantic HTML

## 🛠️ Technologies Used

- **React.js** - Frontend framework
- **React Icons** - Icon library
- **CSS3** - Styling with modern features (Grid, Flexbox, Animations)
- **React Router** - Navigation (if needed for future expansion)

## 📋 Sections

1. **Hero** - Introduction and call-to-action
2. **About** - Professional summary and highlights
3. **Skills** - Technical competencies with visual indicators
4. **Experience** - Professional work history with timeline
5. **Projects** - Featured projects with descriptions and technologies
6. **Education** - Academic background and certifications
7. **Contact** - Contact form and information
8. **Footer** - Quick links and social media

## 🏃‍♂️ Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Navigate to the portfolio directory:
```bash
cd portfolio
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## 📦 Build for Production

To create an optimized production build:

```bash
npm run build
```

The build files will be in the `build` directory, ready for deployment.

## 🌐 Deployment

This portfolio can be deployed to various platforms:

- **Netlify**: Drag and drop the `build` folder
- **Vercel**: Connect your GitHub repository
- **GitHub Pages**: Use `gh-pages` package
- **AWS S3**: Upload the build folder to an S3 bucket

### Deploy to Netlify (Recommended)

1. Run `npm run build`
2. Go to [Netlify](https://www.netlify.com/)
3. Drag and drop the `build` folder
4. Your site is live!

## ✏️ Customization

### Update Personal Information

Edit the following files to customize with your information:

- `src/components/Hero.js` - Name, title, location
- `src/components/About.js` - Professional summary
- `src/components/Skills.js` - Your skills and proficiency levels
- `src/components/Experience.js` - Work experience
- `src/components/Projects.js` - Your projects
- `src/components/Education.js` - Educational background
- `src/components/Contact.js` - Contact information

### Change Colors

Update the CSS variables in `src/index.css`:

```css
:root {
  --primary-color: #3b82f6;
  --secondary-color: #8b5cf6;
  --accent-color: #06b6d4;
  /* ... other colors */
}
```

### Add/Remove Sections

Modify `src/App.js` to add or remove sections as needed.

## 📱 Responsive Breakpoints

- Mobile: < 480px
- Tablet: 481px - 768px
- Desktop: > 768px

## 🤝 Contact

**Shalem Kodali**
- Email: kodalishalem@gmail.com
- Location: Saint Louis, MO 63108

## 📄 License

This project is open source and available for personal use.

---

**Note**: Remember to update social media links and project URLs before deploying!


