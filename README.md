<div align="center">

# Tatsiana Drozd | Web Developer

### Where aesthetics meet code.

Personal portfolio website showcasing my projects, technical skills and web development services.

[Live Website](https://drozdtatsiana.github.io/portfolio/) •
[English Version](https://drozdtatsiana.github.io/portfolio/en.html) •
[GitHub Profile](https://github.com/drozdtatsiana)

</div>

![Tatsiana Drozd — Portfolio Preview](screenshots/portfolio-preview.png)

---

## About the Project

This portfolio brings together my web development projects, technical skills and services.

I designed and developed the website with a focus on visual consistency, clean code, responsive layouts and attention to detail.

The website features a warm burgundy and gold color palette, elegant typography, interactive elements and a bilingual interface.

## Live Demo

- [Russian Version](https://drozdtatsiana.github.io/portfolio/)
- [English Version](https://drozdtatsiana.github.io/portfolio/en.html)

## Features

- Responsive layouts for desktop, tablet and mobile devices
- Bilingual interface (English and Russian)
- Interactive mobile navigation
- Smooth scrolling
- Interactive snowfall animation using HTML Canvas
- Portfolio gallery with live project previews
- GitHub repository links
- Contact form powered by EmailJS
- Automated email replies in English and Russian
- Optimized images in AVIF and WebP formats
- SVG sprite icons
- Keyboard navigation and visible focus states
- Reduced motion support
- Automated deployment with GitHub Actions

## Technologies

| Technology | Purpose |
|---|---|
| HTML5 | Semantic markup |
| CSS3 | Styling and animations |
| SCSS | Modular and maintainable styles |
| JavaScript | Interactive functionality |
| BEM | CSS naming methodology |
| Flexbox | Flexible layouts |
| CSS Grid | Responsive card layouts |
| Gulp | Build automation |
| EmailJS | Contact form and automated replies |
| HTML Canvas | Interactive snowfall animation |
| Git | Version control |
| GitHub Actions | Automated deployment |
| GitHub Pages | Website hosting |

## Design

The visual identity combines warm colors, elegant typography and subtle decorative details.

### Color Palette

| Color | HEX |
|---|---|
| Burgundy | `#400C20` |
| Dark Burgundy | `#2B0816` |
| Gold | `#E8C58F` |
| Gold Accent | `#D4AF76` |
| Beige | `#E6D4B8` |
| Graphite | `#30343B` |

### Typography

- **Cormorant Garamond** — headings and decorative typography
- **Manrope** — body text, navigation and buttons

## Website Sections

- **Home** — introduction and main navigation
- **About Me** — professional background and approach
- **Skills** — technologies and development tools
- **Services** — web development services
- **Projects** — selected projects and source code
- **Contact** — contact form and social links

## Project Structure

```text
portfolio/
├── .github/
│   └── workflows/
│       └── deploy.yml
├── app/
│   ├── components/
│   │   └── en/
│   ├── css/
│   ├── fonts/
│   ├── images/
│   │   ├── sprite/
│   │   └── src/
│   ├── js/
│   ├── pages/
│   ├── scss/
│   ├── index.html
│   └── en.html
├── .gitignore
├── gulpfile.js
├── package.json
├── package-lock.json
└── README.md
```

## Getting Started

### Prerequisites

Make sure you have Node.js, npm and Git installed.

### Installation

Clone the repository.

```bash
git clone https://github.com/drozdtatsiana/portfolio.git
```

Navigate to the project directory.

```bash
cd portfolio
```

Install dependencies.

```bash
npm ci
```

Start the development server.

```bash
npx gulp
```

Open the website in your browser.

```text
http://localhost:3000
```

## Build Process

The development workflow uses Gulp to automate repetitive tasks.

- SCSS compilation
- CSS minification
- JavaScript processing and minification
- Image optimization
- AVIF and WebP conversion
- SVG sprite generation
- HTML component assembly
- BrowserSync live reload

## Deployment

The website is hosted on GitHub Pages.

GitHub Actions automatically deploys the contents of the `app` directory whenever changes are pushed to the `main` branch.

Generated HTML, CSS and JavaScript files are built locally using Gulp before deployment.

## Contact

**Tatsiana Drozd**

Web Developer

- [Portfolio](https://drozdtatsiana.github.io/portfolio/)
- [GitHub](https://github.com/drozdtatsiana)
- [Email](mailto:drozdtatsiana0@gmail.com)

Open to freelance projects, collaborations and professional opportunities.

---

<div align="center">

Designed and developed by **Tatsiana Drozd**

© 2026 Tatsiana Drozd

</div>