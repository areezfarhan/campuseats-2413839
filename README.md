# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

## credit vendors from the website
Vendors
2–3 from 2415599-kafe-zubair and 2414551-kafe-asma

## Live
https://campuseats-2413839.web.app

## Offline behaviour
| Request | Handled by | Strategy | Why |
|---|---|---|---|
| App shell (HTML, JS, CSS) | Precache | Precache | Opens instantly, offline |
| Page URLs (/, /vendor/:id) | navigateFallback | index.html | React Router draws the right page offline |
| /__/auth/ (Google sign-in) | Denylist | Network only | Sign-in must hit Google's servers |
| Menu photos (links) | menu-images | CacheFirst | Photos rarely change; saves mobile data |
| Firestore and Auth | Not the worker | (Week 11) | Firestore has its own offline cache |

## Offline checklist
- [x] Visit home and one vendor online, go offline, reload: menus show
- [x] Place an order offline: the cart empties and "Waiting to send" shows
- [x] Reconnect: the label disappears and the order is in the Firestore console
- [x] Offline, Log in and Register are disabled with a message
- [x] Vendor adds a menu item offline: it syncs when back online