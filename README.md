# 3D-circular-chart-
# 📊 3D Interactive Circular Chart

<div align="center">

![Chart Preview](https://via.placeholder.com/800x400/0a0a0a/ffffff?text=3D+Interactive+Chart+Visualization)

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![Stars](https://img.shields.io/github/stars/yourusername/3d-circular-chart?style=social)](https://github.com/yourusername/3d-circular-chart)

**A stunning, interactive 3D circular chart with animated particle background**

[Live Demo](https://yourusername.github.io/3d-circular-chart) • [Report Bug](https://github.com/yourusername/3d-circular-chart/issues) • [Request Feature](https://github.com/yourusername/3d-circular-chart/issues)

</div>

---

## ✨ Features

- 🎨 **Beautiful 3D Visualization** - Smooth rotating circular chart with perspective effects
- 💫 **Animated Particle Background** - Dynamic particle system with connecting lines
- 🎯 **Interactive Elements** - Hover effects and real-time interactions
- 🌈 **Gradient Colors** - Eye-catching color schemes for each section
- ✨ **Glowing Effects** - Professional lighting and shadow effects
- 📱 **Responsive Design** - Works perfectly on all screen sizes
- 🚀 **Pure Vanilla JS** - No dependencies, lightweight and fast
- 🎭 **Smooth Animations** - 60 FPS performance with requestAnimationFrame

---

## 🖼️ Screenshots

<div align="center">

### Main Chart View
![Main View](https://via.placeholder.com/700x400/10b981/ffffff?text=Main+Chart+View)

### Interactive Hover States
![Hover States](https://via.placeholder.com/700x400/3b82f6/ffffff?text=Interactive+Hover+Effects)

### Particle Animation
![Particles](https://via.placeholder.com/700x400/8b5cf6/ffffff?text=Animated+Particle+Background)

</div>

---

## 🚀 Quick Start

### Installation

1. Clone the repository
```bash
git clone https://github.com/yourusername/3d-circular-chart.git
```

2. Navigate to the project directory
```bash
cd 3d-circular-chart
```

3. Open `index.html` in your browser
```bash
# On macOS
open index.html

# On Linux
xdg-open index.html

# On Windows
start index.html
```

That's it! No build process or dependencies required. 🎉

---

## 📖 Usage

### Basic Implementation

Simply include the HTML file in your project:

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>3D Circular Chart</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <canvas id="particles-canvas"></canvas>
    <div class="container">
        <!-- Chart content -->
    </div>
    <script src="script.js"></script>
</body>
</html>
```

### Customization

Modify the section data in the JavaScript:

```javascript
const sections = [
    { percentage: 40, color: 'url(#grad1)', startAngle: 0 },
    { percentage: 30, color: 'url(#grad2)', startAngle: 144 },
    { percentage: 20, color: 'url(#grad3)', startAngle: 252 },
    { percentage: 10, color: 'url(#grad4)', startAngle: 324 }
];
```

Change particle colors:

```javascript
const colors = ['#10b981', '#3b82f6', '#f59e0b', '#8b5cf6'];
```

---

## 🎯 Use Cases

- **Portfolio Websites** - Showcase skills or project distributions
- **Dashboard Visualizations** - Display analytics and metrics
- **Business Presentations** - Illustrate data in an engaging way
- **Educational Projects** - Teach data visualization concepts
- **Landing Pages** - Add visual interest to marketing sites

---

## 🛠️ Technology Stack

| Technology | Purpose |
|------------|---------|
| HTML5 Canvas | Particle animation rendering |
| CSS3 | Styling, animations, and effects |
| SVG | Scalable vector graphics for chart |
| Vanilla JavaScript | Interactive functionality |
| RequestAnimationFrame | Smooth 60fps animations |

---

## 📊 Chart Breakdown

| Category | Percentage | Color | Icon |
|----------|-----------|-------|------|
| 🌳 Environment | 40% | Green | Tree/Shield |
| 🏦 Finance | 30% | Blue | Bank Building |
| ✈️ Travel | 20% | Orange | Airplane |
| 📱 Social Media | 10% | Purple | Share Network |

---

## 🎨 Color Palette

```css
Environment:   #10b981 → #059669
Finance:       #3b82f6 → #2563eb
Travel:        #f59e0b → #d97706
Social Media:  #8b5cf6 → #7c3aed
```

---

## 🌟 Key Features Explained

### 1. Particle System
- 100 animated particles
- Dynamic connections based on proximity
- Smooth movement with canvas rendering

### 2. 3D Rotation
- Continuous 360° rotation
- Perspective-based depth effect
- Smooth transform animations

### 3. Interactive Hover
- Section highlighting on hover
- Legend synchronization
- Visual feedback with scaling

### 4. Responsive Design
- Mobile-friendly layout
- Adaptive sizing
- Touch-optimized interactions

---

## 📱 Browser Support

| Browser | Version | Status |
|---------|---------|--------|
| Chrome | 90+ | ✅ Fully Supported |
| Firefox | 88+ | ✅ Fully Supported |
| Safari | 14+ | ✅ Fully Supported |
| Edge | 90+ | ✅ Fully Supported |
| Opera | 76+ | ✅ Fully Supported |

---

## 🤝 Contributing

Contributions are what make the open source community amazing! Any contributions you make are **greatly appreciated**.

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📝 License

Distributed under the MIT License. See `LICENSE` for more information.

---

## 👨‍💻 Author

**Your Name**

- Website: [yourwebsite.com](https://yourwebsite.com)
- GitHub: [@yourusername](https://github.com/yourusername)
- LinkedIn: [Your Name](https://linkedin.com/in/yourprofile)
- Twitter: [@yourhandle](https://twitter.com/yourhandle)

---

## 🙏 Acknowledgments

- Icons inspired by modern UI design principles
- Color palette from Tailwind CSS
- Animation techniques from CSS-Tricks
- Particle system concept from creative coding community

---

## 📈 Project Stats

![GitHub repo size](https://img.shields.io/github/repo-size/yourusername/3d-circular-chart)
![GitHub last commit](https://img.shields.io/github/last-commit/yourusername/3d-circular-chart)
![GitHub issues](https://img.shields.io/github/issues/yourusername/3d-circular-chart)
![GitHub pull requests](https://img.shields.io/github/issues-pr/yourusername/3d-circular-chart)

---

## 💖 Support

If you like this project, please consider:

- ⭐ Starring the repository
- 🐛 Reporting bugs
- 💡 Suggesting new features
- 🔗 Sharing with others

---

<div align="center">

**Made with ❤️ and JavaScript**

⭐ **Star this repo if you find it helpful!** ⭐

</div>
