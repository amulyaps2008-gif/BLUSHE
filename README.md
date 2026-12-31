# BLUSHE — Your Beauty, Your Ritual.

A polished, responsive static e-commerce storefront for **BLUSHE**, a minimalist luxury beauty and skincare brand. Built with React, Vite, Tailwind CSS, and Lucide React icons—designed for zero-backend hosting on GitHub Pages.

## Brand Identity

- **Palette**: Grapefruit (`#da6c81`), Vanilla (`#f5e9d0`), Raspberry (`#bf2b54`), Deep Raspberry (`#971d3f`), Berry Ink (`#360a18`)
- **Typography**: `Cormorant Garamond` (editorial display serif) paired with `DM Sans` (body sans-serif)
- **Pricing**: Formatted in Indian Rupees (INR / ₹)

## Features

- Sticky responsive navigation bar with mobile menu drawer
- Live product search overlay with instant matching results
- Category filtering (`All`, `Skincare`, `Makeup`, `Haircare`, `Bodycare`) and price sorting
- Asymmetric editorial hero section, featured categories, best sellers (8 products), promotional banner, and new arrivals
- Product quick-view modal with botanical ingredients, ratings, and usage ritual notes
- Interactive shopping bag side drawer with quantity steppers, item removal, free-shipping progress bar, INR subtotal calculation, and safe demo checkout confirmation
- Saved wishlist drawer with move-to-bag functionality
- Persistent cart and wishlist stored locally via `localStorage`
- Customer reviews section, About BLUSHE story, and newsletter form with client-side validation
- Accessible focus states, reduced-motion support, and resilient image fallbacks

## Project Structure

```text
├── .github/workflows/deploy.yml   # GitHub Pages automated deployment
├── public/                        # Static public files
├── src/
│   ├── assets/images/             # Bundled beauty product photography
│   ├── components/                # Modular UI components
│   │   ├── About.tsx
│   │   ├── CartDrawer.tsx
│   │   ├── Categories.tsx
│   │   ├── Footer.tsx
│   │   ├── Hero.tsx
│   │   ├── LegalModal.tsx
│   │   ├── Navbar.tsx
│   │   ├── Newsletter.tsx
│   │   ├── ProductCard.tsx
│   │   ├── ProductGrid.tsx
│   │   ├── ProductImage.tsx
│   │   ├── ProductModal.tsx
│   │   ├── PromoBanner.tsx
│   │   ├── Reviews.tsx
│   │   └── WishlistDrawer.tsx
│   ├── context/
│   │   └── CartContext.tsx        # Cart, wishlist & toast state with localStorage
│   ├── data/
│   │   └── products.ts            # Catalog, categories, reviews & INR formatter
│   ├── pages/
│   │   └── Home.tsx
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── index.html
├── package.json
└── vite.config.ts
```

## Getting Started

### Prerequisites

- Node.js 18+ (recommended: Node.js 20 LTS)
- npm 9+

### Installation

```bash
npm install
```

### Development

Start the local development server:

```bash
npm run dev
```

### Build for Production

Generate the static bundle inside `dist/`:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

### Type Check

```bash
npm run lint
```

## Deploying to GitHub Pages

Vite is pre-configured with a relative base path (`base: process.env.VITE_BASE_PATH || './'`) so bundled scripts, styles, and product photography resolve correctly whether hosted at a custom domain or under a repository subpath (`https://<username>.github.io/<repo-name>/`).

1. Push this repository to GitHub with `main` (or `master`) as your default branch.
2. In your GitHub repository, open **Settings → Pages**.
3. Under **Build and deployment → Source**, select **GitHub Actions** *(do **not** use "Deploy from a branch" with `main / (root)`, because browsers cannot run raw `/src/main.tsx` directly and will show a blank page)*.
4. Push any commit to `main` (or trigger **Deploy BLUSHE to GitHub Pages** manually from the **Actions** tab).
5. Your live static storefront will be published automatically from the compiled `dist/` folder.

*(If you prefer deploying to a specific subpath manually, run `VITE_BASE_PATH="/your-repo-name/" npm run build`.)*

### Fixing a Blank Page on GitHub Pages

- Make sure **Settings → Pages → Source** is set to **GitHub Actions** (not **Deploy from a branch**).
- Check the **Actions** tab and confirm the **Deploy BLUSHE to GitHub Pages** workflow succeeded. If it was skipped or failed before, re-run it from the Actions tab after pushing these changes.
- Verify the **public/.nojekyll** file is included in your repo so GitHub Pages serves all bundled assets.

## Notes

- This project is strictly a **static frontend showcase**.
- Cart and wishlist persistence use browser `localStorage`.
- Newsletter sign-ups and demo checkout flows perform frontend validation and confirmation only; no external emails or real payments are processed.
