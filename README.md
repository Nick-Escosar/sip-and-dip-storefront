# Sip & Dip Coffee & Glaze Co. — Online Storefront

Lab Exam / Group Project: an online shop built with **ReactJS + Vite**, **React-Bootstrap** for UI, and **React Router** for navigation.

## Run it

```bash
npm install
npm run dev      # opens at http://localhost:5173
npm run build    # production build into /dist
```

## Pages (React Router)

| Route | Page |
|-------|------|
| `/` | Home – call to action, featured products, button to the product page |
| `/shop` | Shop – 6 products with category filter |
| `/product/:id` | Product page – description, highlights, Add to Cart (layout only) |
| `/about` | About – owners (group members) and the inspiration story |
| `/contact` | Contact Us – store info, location, contact form |

## Customize

- Products: `src/data/products.js`
- Group members: `src/data/team.js` (replace the placeholder names)
- Colors / theme: `src/styles/theme.css`
