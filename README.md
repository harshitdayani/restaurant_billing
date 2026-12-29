# RestoBill

A restaurant billing front end built with React and TypeScript. Staff pick dishes from the menu, adjust the cart and fill in a checkout form for dine-in, takeaway or online orders.

![Menu page with search, category filters and a cart showing two dishes](docs/menu.png)

## What it does

- Search the menu by name and filter it by category
- Add dishes to a cart, change quantities and remove items; out-of-stock dishes can't be added
- Keep the cart and the light or dark theme after a page refresh, using local storage
- Validate checkout by order type: dine-in needs a table number, online needs Zomato or Swiggy
- Build a typed order with line totals and 5% tax

| Checkout with validation | Dark theme |
|---|---|
| ![Checkout form showing errors for a missing name and table number](docs/checkout.png) | ![Menu page in the dark theme](docs/dark.png) |

## Not built yet

This is the front end only. The menu is sample data, submitting an order logs it to the browser console, and the Orders page is a placeholder.

## Run it

Needs Node.js 20.19 or later.

```bash
npm install
npm run dev
```

`npm run build` checks the types and writes the finished site to `dist/`.

## Built with

React 19, TypeScript, Vite, Tailwind CSS, React Router, React Hook Form and Zod.

## Where things are

| Path | What it does |
|---|---|
| `src/context/CartContext.tsx` | Cart state and its reducer |
| `src/hooks/usePersistentReducer.tsx` | A reducer that saves its state to local storage |
| `src/components/cart/CheckoutFormRHF.tsx` | Checkout form and validation rules |
| `src/utils/pricing.ts` | Line totals, tax and grand total |
| `src/components/menu/MenuList.tsx` | Menu, search and filters, with the sample data |
