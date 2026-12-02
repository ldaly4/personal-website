# Lucy Daly’s personal website

Live website: https://ldaly4.github.io/personal-website/

Repository: https://github.com/ldaly4/personal-website

Open `index.html` in a browser. This site uses plain HTML, CSS, JavaScript and local SVG assets. No dependencies, backend or build required.

This review uses one permanent spiral notebook on the desk. Choosing an object changes that notebook’s pages in place; the surrounding desk remains available. Formula Trinity has five placeholder spreads (ten individual pages on phones). The six other objects select a single coming-soon spread. Intro, contact destinations and project copy are clearly labelled draft content.

## Editing

All copy, contact links, object labels and desktop positions, and book pages are in `content.js`. Instructions at the top explain adding an object or book and replacing illustrations with real photos. Add images to `assets/`, including an `alt` description. Object illustration keys are defined in `illustrations.js`.

Each book supports `kicker`, `title`, `cover`, `art`, and `spreads`. Each spread supports `title`, `kicker`, `paragraphs`, `image`, `alt`, `caption`, `illustration`, `tint`, `note`, `sticker`, and optional `links: [{ label, url }]`.

Change each example contact URL and remove `example: true` to activate it. Set `contactNote` and `intro` to the final copy. While `example` is true the visible links explain their placeholder state when clicked.

## Interaction

Click the model car to select Formula Trinity in the central notebook. Use folded corners, chunky arrows, keyboard arrows, or swipes to turn pages. Escape or “Intro” returns to the introductory pages. Select another object at any time to switch chapters. Each chapter has its own URL hash, such as `#formula-trinity`. Browser Back and Forward restore chapter selections. The notebook stays on the desk throughout, without a modal or dimmed background. Sound starts off each visit. Reduced motion uses fades.

## Deployment

For Netlify, use this folder as the publish directory with no build command. For GitHub Pages, publish the contents of this folder at the selected branch root or `/docs`. Asset paths are relative, so project subpaths work. No redirects are required for hash links. Canonical and social sharing tags use the GitHub Pages URL. The included preview is a screenshot of the desktop.

This repository contains only the personal website and its assets.
