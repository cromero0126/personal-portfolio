\# Personal Portfolio Website



A responsive, single-page personal portfolio built with \*\*HTML5, CSS3, and vanilla JavaScript\*\*. It showcases projects, technical skills, and recommendations through a clean, accessible interface that adapts to different screen sizes and automatically follows the visitor's light or dark system preference.



Built without frameworks, external libraries, or build tools.



\## Preview



The portfolio supports both light and dark themes.



| Light Mode | Dark Mode |

|:---:|:---:|

| !\[Portfolio in light mode](docs/portfolio-light.png) | !\[Portfolio in dark mode](docs/portfolio-dark.png) |



\## About This Project



This website began as the final assignment for the \*\*IBM Introduction to HTML, CSS, \& JavaScript\*\* course on Coursera. The original assignment provided the foundation for the project, which was subsequently redesigned and expanded into an independent portfolio website.



The redesign introduced a reusable CSS design system, responsive navigation, interactive recommendation submission, automatic dark mode, and accessibility improvements. The code was also reviewed and refactored with AI assistance.



\## Features



\- \*\*Responsive Layout:\*\* Adapts to mobile phones, tablets, and desktop screens using Flexbox and CSS Grid.

\- \*\*Navigation:\*\* Sticky header, mobile hamburger menu with a visible label, smooth scrolling, and an indicator for the currently viewed section.

\- \*\*Dark Mode:\*\* Automatically follows the visitor's operating-system color-scheme preference.

\- \*\*Interactive Recommendations:\*\* Visitors can submit recommendations through a form with input validation, inline error feedback, and a confirmation dialog.

\- \*\*Accessibility:\*\* Semantic HTML landmarks, skip navigation link, visible keyboard focus indicators, labeled form fields, keyboard interaction, and reduced-motion support.

\- \*\*Back-to-Top Button:\*\* Appears after the visitor scrolls down the page.

\- \*\*External Link Accessibility:\*\* Screen-reader notices identify links that open in a new browser tab.



\## Technical Highlights



\- \*\*CSS Architecture:\*\* Organized stylesheets with reusable design tokens, shared card and button components, and clearly defined sections.

\- \*\*Responsive Layouts:\*\* Auto-fitting CSS Grid layouts for project and recommendation cards, combined with Flexbox for flexible skill cards and navigation.

\- \*\*Navigation Logic:\*\* JavaScript synchronizes the menu's ARIA attributes with its open or closed state. The mobile menu closes when a visitor clicks outside it, presses Escape, selects a navigation link, or moves keyboard focus outside the navigation. Escape also returns focus to the menu button.

\- \*\*Safe Form Handling:\*\* Submitted recommendation text is inserted using `textContent`, preventing visitor input from being interpreted as HTML.

\- \*\*Native HTML Dialog:\*\* The `<dialog>` element provides modal behavior, keyboard focus management, Escape handling, and a backdrop without requiring an external library.

\- \*\*Scroll-Aware Navigation:\*\* The active navigation link updates as the visitor scrolls. Updates are coordinated with `requestAnimationFrame` to avoid unnecessary repeated calculations.

\- \*\*Theming:\*\* CSS custom properties make it possible to switch the color system under `prefers-color-scheme`.

\- \*\*Motion Preferences:\*\* The stylesheet respects `prefers-reduced-motion` for visitors who prefer fewer animations.



\*\*Note:\*\* Recommendations submitted through the form are dynamically displayed in the current browser session. They are not stored in a database or persisted after the page is reloaded.



\## Technologies



| Technology | Purpose |

|---|---|

| HTML5 | Semantic structure and accessible content |

| CSS3 | Styling, custom properties, Flexbox, CSS Grid, transitions, and dark mode |

| JavaScript (ES6+) | DOM manipulation, event handling, form validation, and interactive functionality |



\## Project Structure



```text

personal-portfolio/

│

├── index.html

├── style.css

├── script.js

├── laptop\_work.gif

├── README.md

│

├── docs/

│   ├── portfolio-light.png

│   └── portfolio-dark.png

│

└── html\_finalprojimages/

&#x20;   ├── bullet.png

&#x20;   ├── c++.png

&#x20;   ├── checkmark.svg

&#x20;   ├── CSS3.png

&#x20;   ├── envelope.png

&#x20;   ├── flash.png

&#x20;   ├── flask.png

&#x20;   ├── home.png

&#x20;   ├── html5.png

&#x20;   ├── java.png

&#x20;   ├── js.jpeg

&#x20;   ├── node.png

&#x20;   ├── phone.png

&#x20;   ├── python.png

&#x20;   ├── react.png

&#x20;   └── waving-hand.png

```



\## Getting Started



No installation, dependencies, or build tools are required. A modern web browser is sufficient to run the project.



\### Prerequisites



\- A modern web browser.

\- Git (if cloning the repository).

\- A code editor, such as Visual Studio Code (optional).



\### Installation



1\. Clone the repository:



&#x20;  ```bash

&#x20;  git clone https://github.com/cromero0126/personal-portfolio.git

&#x20;  ```



2\. Navigate to the project directory:



&#x20;  ```bash

&#x20;  cd personal-portfolio

&#x20;  ```



3\. Open `index.html` in your browser.



Alternatively, use the Live Server extension in Visual Studio Code for local development.



\## Future Improvements



\- Add a functional downloadable resume.

\- Connect personal GitHub and LinkedIn profiles.

\- Deploy the website using GitHub Pages.

\- Explore persistent storage for submitted recommendations.



\## Acknowledgments



This project originated as the final assignment for the \*\*IBM Introduction to HTML, CSS, \& JavaScript\*\* course on Coursera. The course provided the initial structure and learning foundation, while the subsequent redesign and enhancements were developed as an independent project.





