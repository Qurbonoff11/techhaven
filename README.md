# TechHaven — kompyuter qismlari do'koni

React 18 + Vite 6 + Tailwind v4 + Framer Motion + React Router (HashRouter)

```
npm install
npm run dev
```
Admin: `/#/signin` → admin@techhaven.uz / admin123

## Papka tuzilmasi
```
src/
  constants.js        # barcha konstantalar (nav, statuslar, kalitlar...)
  data/               # seed ma'lumotlar va kategoriyalar
  utils/              # storage, image (sof funksiyalar)
  reducers/           # auth, products, cart, orders — sof reducerlar
  context/            # Auth/Products/Orders/Cart provider + useX hooklar
  hooks/              # custom hooklar (usePersistedReducer, useCatalogFilters, ...)
  components/
    ui/               # Select, Modal, SectionTitle
    layout/           # Layout, Header, NavBar, SearchBox, UserMenu, Footer ...
    product/          # ProductCard, ProductGrid, ProductImage, Stars
    cart/             # CartDrawer, CartItem, CheckoutForm
    home/             # Hero, CategoryGrid, OfferBanner ...
    admin/            # Sidebar, tablar, ProductForm ...
  pages/              # Home, Catalog, Contact, Auth, Admin
```
## State boshqaruvi
- `useReducer` + Context: auth, products, orders (localStorage'ga `usePersistedReducer` bilan saqlanadi), cart.
- `useCheckout` — savat, buyurtma, ombor va foydalanuvchini bitta amalga birlashtiradi.
- URL query (`?q=&cat=&sort=`) — katalog filtrlarining yagona manbasi (`useCatalogFilters`).
