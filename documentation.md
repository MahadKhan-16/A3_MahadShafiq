# Project Documentation: Figma to Responsive Webpage

## Overview
This project is a high-fidelity frontend conversion of a Figma design into a fully responsive webpage. It was developed to meet strict constraints: utilizing only **semantic HTML5**, **Bootstrap 5** (via CDN), and **custom CSS**, with an absolute prohibition on JavaScript and C#.

The final product is a production-ready, mobile-first landing page for "Certo Software", demonstrating advanced layout techniques, responsive grid management, and precise styling.

---

## Technical Constraints & Implementations
- **No JavaScript:** All interactive elements, including the horizontal scrolling mechanism in the Testimonials section, were implemented strictly using CSS (`overflow: auto` and hidden scrollbars).
- **Bootstrap 5 Integration:** The layout relies heavily on Bootstrap's responsive grid system (`container`, `row`, `col-lg`, `col-md`), spacing utilities (`pt-5`, `mb-4`), and flexbox classes to ensure a seamless experience across all device sizes.
- **Custom CSS Architecture:** A dedicated `style.css` file was used to define design tokens (CSS variables for colors), custom typography integrations (Inter and Public Sans), and complex overlapping layouts (e.g., the split-background hero section).

---

## Page Architecture & Sections

### 1. Header Navigation
- **Structure:** Clean, white navigation bar using Bootstrap's `navbar`. 
- **Features:** A brand logo on the left, and right-aligned navigation links alongside a prominently styled "Sign in" button. 

### 2. Hero Section
- **Design:** Features a complex split background (Light Blue on the left, Indigo on the right). 
- **Content:** A bold value proposition on the left with dual call-to-action (CTA) buttons, paired with a large phone mockup on the right.
- **Responsiveness:** On mobile devices, the background splits vertically rather than horizontally, and text centers itself for readability.

### 3. Testimonials
- **Features:** A horizontal, swipeable gallery of review cards.
- **Implementation:** Built using a flex-nowrap row with `overflow-auto`. Scrollbars were hidden via custom CSS (`scrollbar-width: none` and `::-webkit-scrollbar { display: none; }`) to maintain a clean aesthetic without requiring JavaScript carousels.

### 4. "Featured In" & Features Grid
- **Asset Integration:** Image-based logos and feature cards were aligned cleanly.
- **Grid Layout:** The 6 features are displayed in a responsive `3x2` grid on desktops, collapsing to `2x3` on tablets, and `1x6` on mobile phones.

### 5. Content Highlights ("At Certo" & Info Cards)
- **Visuals:** Uses offset imagery and shadow-lifted cards to create depth.
- **Styling:** Custom background colors match the Figma tokens (Yellow and Light Blue).

### 6. Insights (Blog Section)
- **Implementation:** A 3-column grid featuring large visual cards. The images scale naturally to fill the container, ensuring embedded text within the provided screenshot assets remains highly legible. Floating "badge" overlays were used to categorize content.

### 7. Footer
- **Structure:** A dark navy multi-column footer containing company links, a newsletter signup form, and copyright information.
- **Icons:** Integrated lightweight, inline SVGs for Twitter, Facebook, and YouTube to eliminate the need for external icon font libraries (like FontAwesome), further optimizing page load and keeping external dependencies to an absolute minimum.

---

## Responsive Breakpoints
The webpage dynamically adjusts across three primary breakpoints:
- **Mobile (`< 768px`):** Single-column layouts, stacked buttons, and vertically split backgrounds.
- **Tablet (`768px - 992px`):** Two-column grids for features and insights, optimized font sizing.
- **Desktop (`> 992px`):** Full multi-column layouts matching the original wide-screen Figma canvas.

## Conclusion
The project successfully bridges the gap between static Figma design and interactive web reality. By strictly leveraging CSS and HTML5, the page achieves 100% visual fidelity while adhering to rigorous performance and dependency constraints.
