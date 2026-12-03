# Web Development Lab 3: Responsive Personal Portfolio
# DEMO WEBSITE https://divyansh-ml.github.io/web-dev-lab-3/
## Description
An upgraded, responsive personal portfolio website built using semantic HTML5 and modern CSS3. This project enhances a basic portfolio structure by implementing CSS Flexbox for navigation and hero alignment, CSS Grid for multi-column skill and project layouts, relative CSS units (`rem`, `vw`, `%`), smooth hover transitions, and `@keyframes` animations.

## Features Implemented
- **Layout Architecture:** Sticky Flexbox header, two-column Flexbox hero section, and responsive CSS Grid layouts for Skills and Projects.
- **Animations & Interactivity:** Continuous `@keyframes` color-shifting role title, entrance fade-in animations, and card/button hover elevation effects.
- **Relative Units:** Built with `rem`, `%`, and `clamp()` fluid typography for consistent scaling across screen sizes.

## Steps to View Responsive Behavior
1. Open `index.html` in any modern web browser (Chrome, Edge, or Firefox).
2. Right-click anywhere on the page and select **Inspect** (or press `Ctrl + Shift + I` / `F12`).
3. Toggle the **Device Toolbar** (`Ctrl + Shift + M`) to test the layout across standard viewports.

### Breakpoints Tested
- **Desktop (`> 900px`):** Two-column hero layout (text on left, circular profile image on right) and a 3-column skills grid.
- **Tablet (`<= 900px`):** Skills grid adapts smoothly into a 2-column layout with balanced spacing.
- **Mobile (`<= 640px`):** Navigation links wrap cleanly, hero section stacks vertically (text above profile image), and all skill/project cards collapse into a single column.
