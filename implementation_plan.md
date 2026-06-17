# Implementation Plan - "Pretty Pressed" E-Commerce Website

Build a premium, highly aesthetic marketing and e-commerce website for **Pretty Pressed**, a handmade, customizable press-on nail business currently selling via Instagram (`@prettypressed.in`). The site will convert social media followers into paying customers by highlighting customization, salon-quality convenience, and reusability, all wrapped in a rich boutique visual style.

---

## User Review Required

We are targeting a boutique, high-contrast visual style utilizing the requested token colors. Here are key points requiring your feedback:

> [!IMPORTANT]
> **Tailwind CSS Integration**:
> I propose installing Tailwind CSS v3 for this React + Vite + TS project, using a standard `tailwind.config.js` to easily map the brand's color tokens to utility classes (e.g., `bg-burgundy`, `text-cream`, `border-gold`). Let me know if you prefer Tailwind v4.

> [!IMPORTANT]
> **Checkout Handoff**:
> For custom orders and cart checkout, we can generate a pre-filled WhatsApp message redirecting to their WhatsApp ordering channel, as the brand currently operates this way. A mockup checkout form will also support Razorpay/Stripe stubs.

---

## Open Questions

1. **WhatsApp Redirection**: Do you want the final "Checkout" and "Send Custom Order" CTAs to directly generate and open a pre-filled WhatsApp text (e.g. including details like "Nail Set: Crimson Sparkle, Size: M, Shape: Coffin, Total: ₹1299")? This is highly effective for converting Instagram/WhatsApp-based audiences.
2. **Standard Sizing Guide**: Should we include a size-chart popup/modal inside the FAQ or product page so users can accurately measure their nails before picking S/M/L?

---

## Proposed Changes

We will install necessary dependencies, configure Tailwind with the design tokens, and structure the application cleanly.

### Dependencies Setup

#### [MODIFY] [package.json](file:///c:/Users/Hemant%20Rathod/Desktop/Pressed%20Nails/package.json)
- Add Tailwind CSS, PostCSS, Autoprefixer, Framer Motion, and Lucide React to the dependencies/devDependencies.

### Styling & Configuration

#### [NEW] [tailwind.config.js](file:///c:/Users/Hemant%20Rathod/Desktop/Pressed%20Nails/tailwind.config.js)
- Configure Tailwind CSS content paths and custom theme colors, transitions, and typography (Fraunces and Inter).

#### [NEW] [postcss.config.js](file:///c:/Users/Hemant%20Rathod/Desktop/Pressed%20Nails/postcss.config.js)
- Standard PostCSS configuration for Tailwind.

#### [MODIFY] [index.css](file:///c:/Users/Hemant%20Rathod/Desktop/Pressed%20Nails/src/index.css)
- Import Google Fonts (Fraunces and Inter).
- Define custom properties (`--color-burgundy`, etc.) and base typography styling.
- Configure tailwind directives.

### Application Components

#### [NEW] [types.ts](file:///c:/Users/Hemant%20Rathod/Desktop/Pressed%20Nails/src/types.ts)
- Common interfaces for products, cart items, custom order builder states, etc.

#### [NEW] [mockData.ts](file:///c:/Users/Hemant%20Rathod/Desktop/Pressed%20Nails/src/mockData.ts)
- Rich product list for *Everyday & Soft* and *Bold & Glam* collections. Includes high-quality metadata, pricing, features, availability flags, and detailed descriptive fallback text.
- Simulated Instagram feed and customer testimonials.

#### [NEW] [CaseHero.tsx](file:///c:/Users/Hemant%20Rathod/Desktop/Pressed%20Nails/src/components/CaseHero.tsx)
- The signature interactive "open the case" hero section.
- Under aubergine-black (`#1A0E12`) background, renders a beautiful CSS/SVG plastic nail case.
- On mount, orchestrates entrance animations: title wordmark fade-in, followed by the case lid swinging open to reveal fanned nail swatch cards (burgundy, gold, pinks, coffin/almond shapes).
- Highly responsive, with touch-friendly elements.

#### [NEW] [CustomOrderBuilder.tsx](file:///c:/Users/Hemant%20Rathod/Desktop/Pressed%20Nails/src/components/CustomOrderBuilder.tsx)
- The visual step-by-step custom order panel.
- Base shapes picker (coffin, almond, square, stiletto, round) with interactive SVG visual previews.
- Length selector, color/finish direction, notes, and a WhatsApp / Email submit flow.

#### [NEW] [CartDrawer.tsx](file:///c:/Users/Hemant%20Rathod/Desktop/Pressed%20Nails/src/components/CartDrawer.tsx)
- Slide-out cart drawer with live subtotal, shipping notice, line items (with size details), and seamless checkout handoff mockup.

#### [MODIFY] [App.tsx](file:///c:/Users/Hemant%20Rathod/Desktop/Pressed%20Nails/src/App.tsx)
- Assemble navigation, Case Hero, trust strip, How It Works, Shop grid (with filtering, sort, and share mechanisms), carousel, Custom Order builder, social proof, about story, FAQs, contact capture, and footer.
- Orchestrate state for cart, search overlay, and custom order builder.

---

## Verification Plan

### Automated Tests
We will build the application using Vite build tools to confirm no TypeScript or linting errors exist:
- `npm run build`

### Manual Verification
- Visual audit of responsive layout across breakpoints (mobile 375px, tablet 768px, desktop 1280px+).
- Testing cart flows (adding, updating quantity, size selector, drawer open/close).
- Testing case opening animations and builder selections.
- Testing accessibility (checking tab indexes, focus outline color, screen reader-friendly image alt texts).
