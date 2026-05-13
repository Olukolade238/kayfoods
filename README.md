# KayFood — Fresh Food Delivered To You

A responsive food delivery landing page built with **React**. It showcases a sticky header with navigation, a hero banner, an interactive image gallery with hover tooltips, and a footer with social links — all styled from a single CSS file.

---

## Features

- **Sticky Header** — stays visible on scroll with an animated underline nav
- **Hero Banner** — warm gradient background with a headline and two call-to-action buttons
- **Image Gallery** — 4-column grid of food photos; hover reveals the dish name via a tooltip overlay
- **Reusable Button** — single component that renders either a `primary` or `secondary` style via props
- **Footer** — copyright notice and social media icon links (Instagram, X, LinkedIn)


---

## Components

### `App.js`
The root component. Defines the gallery image URLs and the banner content (title, body text, button labels) as props, then passes them down to the relevant child components.

### `Header`
Displays the KayFood logo and the main navigation links: Home, Menu, About, and Contact. Sticky-positioned so it remains at the top of the viewport on scroll.

### `Banner`
Hero section with a title, descriptive paragraph, and two buttons. 

### `Button`
Reusable button component. Uses the `props` object (not destructured) to read its configuration

### `Gallery`
Renders a 4-column image grid from the `images` array passed by `App`. Uses `.map()` to create each card. A `foodNames` array is defined internally and displayed as a tooltip on hover.

### `Footer`
Displays the copyright line and social media icon links (Font Awesome icons). Laid out as a horizontal flex row.

---

## Technologies Used

- [React 18](https://react.dev/) — component-based UI
- [Create React App](https://create-react-app.dev/) — project scaffolding
- [Font Awesome](https://fontawesome.com/) — social media icons (CDN)
- [Google Fonts](https://fonts.google.com/) — Playfair Display & Inter
- [Unsplash](https://unsplash.com/) — food photography

---