# Fixed Height Demos

Three interactive prototypes demonstrating why fixed heights lead to more consistent, stable UI layouts.

## Demos

| Demo | Description |
|------|-------------|
| **Button height consistency** | Shows how a button without a fixed height shifts size across variants (text + icon, text only, icon only), while a fixed-height button stays stable. |
| **Header height consistency** | Shows how a group header that renders a settings icon for admins causes a layout shift when a user switches roles, compared to a header locked to a fixed height. |
| **Input height consistency** | Shows how an input field without a fixed height grows taller when tags replace placeholder text, while a fixed-height field holds its position. |

## Running locally

```bash
npm install
npm run dev
```

Then open [http://localhost:5173](http://localhost:5173).

## Stack

- React 18
- Vite 5
- Schibsted Grotesk (Google Fonts)
- No external UI libraries — all styles are inline React

## File structure

```
├── App.jsx                  # Root with demo switcher nav
├── ButtonHeightDemo.jsx     # Button height consistency
├── GroupHeaderDemo.jsx      # Header height consistency
├── InputTagsDemo.jsx        # Input height consistency
├── main.jsx                 # React entry point
├── index.html
├── vite.config.js
└── package.json
```
