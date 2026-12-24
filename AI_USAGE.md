# AI usage log

Using AI never costs marks; a vague or missing log does.
Add a new section every week, before you tag. Did not use AI? Write "None" under Tool(s).

## Week 1
- Tool(s): none 
- What I asked for: none
- What I kept, changed or rejected, and why: none
- One thing the AI got wrong and how I fixed it: none

## Week 2
- Tool(s): none 
- What I asked for: none
- What I kept, changed or rejected, and why: none
- One thing the AI got wrong and how I fixed it: none

## Week 3
- Tool(s): QWEN AI 

- What I asked for: 
I asked the AI to help me understand the Week 3 lab sheet and how to upgrade my Week 2 code. Specifically, I asked how to convert my vendors.js file to vendors.json without breaking it, and how to fill in the // TODO sections in the new components (CartItem, CartPage, CheckoutForm) and App.jsx while keeping my original code structure intact.

- What I kept, changed or rejected, and why: 
I kept the overall layout and state structure of my App.jsx because the AI explained it was the correct way to "lift state up". I kept my original vendor data. I changed the syntax of my data (single quotes to double quotes, removed export) because the AI explained that JSON is strictly for data and doesn't allow JavaScript syntax.

- One thing the AI got wrong and how I fixed it: none

## Week 4
- Tool(s): QWEN AI

- What I asked for: 
.How to structure the useLocalStorage custom hook with a try/catch block around JSON.parse as required
.How to extract the Week 3 fetch logic (loading, error, reload) out of App.jsx and into a custom useVendors.js hook.
.How to set up the CartContext and CartProvider so that both the cart and orders arrays are saved using useLocalStorage to survive page refreshes.

- What I kept, changed or rejected, and why:
.I kept the basic structure of the useLocalStorage hook, but I added the try/catch block as specified in the lab sheet to prevent crashes on bad JSON.
.I completely removed the Week 3 view state ('menu' | 'cart' | 'done') from App.jsx and replaced it with React Router <Routes> and <Route> elements.

- One thing the AI got wrong and how I fixed it:
.The AI suggested importing routing components (like BrowserRouter and Link) from react-router-dom. However, the lab sheet explicitly states that in React Router 8, everything is imported from react-router and the old react-router-dom package no longer exists.

## Week 6
- Tool(s): QWEN AI

- What I asked for: 
I used the AI to help me complete the Firestore TODOs (B2 to B5), like setting up the `onSnapshot` listeners, writing the `writeBatch` for orders, and creating the `OrderActions` component. I also asked for help moving my "Recently Viewed" personal feature from localStorage to Firestore (B6), and to help me draft the answers for the REFLECTION.md questions.

- What I kept, changed or rejected, and why:
I kept the core Firestore logic the AI provided, like the `subscribeToRecent` hook and the `placeOrders` batch function. However, I had to be careful with how I applied its code. I made sure to only add the new lines it suggested without letting it delete my existing file structure or my original comments.

- One thing the AI got wrong and how I fixed it:
When I asked it to update my `CartProvider.jsx` for the recently viewed feature, it completely rewrote the file and deleted my old code and comments instead of just adding the new lines. I had to tell it to stop deleting my original commands. Later, it gave me a snippet for `RecentlyViewed.jsx` where it changed the hook to `useRecent` but forgot to update the variable name in the `if` condition, which caused a "recentlyViewed is not defined" error until I caught it and fixed it myself.

## Week 7
- Tool(s): QWEN AI

- What I asked for: 
I asked the AI to help me implement the Week 7 features, specifically adding user roles (admin, vendor, student), building the vendor dashboard (B3), and writing the Firestore Security Rules (B5). I also asked for help debugging why my vendor dashboard kept saying "You do not own a shop yet" even after I updated the database, and how to use the Rules Playground to take screenshots for my M2 report.

- What I kept, changed or rejected, and why:
I kept the core logic for the vendors.js and orders.js services, as well as the new pages like DashboardPage and AdminPage. However, I had to change a lot of the code from the lab sheet PDF because the PDF had many OCR/copy-paste errors (like extra spaces inside strings, e.g., ' admin ' instead of 'admin', and w riteBatch). I also added the vendorOwnerUid field to the orders in orders.js so that the security rules would work properly.

- One thing the AI got wrong and how I fixed it:
When my vendor dashboard was empty and showing "You do not own a shop yet", the AI initially thought the issue was a missing Firestore index or a security rule blocking the query. We added debug logs to the code, which revealed that the query was returning 0 documents. The actual problem was a tiny case-sensitivity typo: when I copied the UID from the Firebase console, I accidentally copied a lowercase l instead of an uppercase L. The AI helped me write the console.log statements that finally allowed me to spot the mismatch and fix it.

## Week 8
- Tool(s): QWEN AI

- What I asked for: 
I asked for help understanding how to use memo and useCallback to stop unnecessary re-renders. I also asked for help writing the pure function for my "Recently Viewed" feature and setting up the test cases for it. Later, I asked for help figuring out why my feature wasn't saving to the database.

- What I kept, changed or rejected, and why:
I kept the logic for the pure function and the test structures, but I typed out the actual code myself to make sure I understood it. I changed the AI's initial suggestion for saving data; it told me to use localStorage, but I adapted it to use my existing Firebase useRecent hook instead.

- One thing the AI got wrong and how I fixed it:
he AI initially suggested saving the "recently viewed" items directly to localStorage inside the MenuItemCard component. However, my app is already set up to use Firebase Firestore. Because of this, the UI wasn't updating. I had to ignore the localStorage advice and instead fix my firestore.rules to allow writes to the recent collection, which actually solved the problem.

## Week 9
- Tool(s): QWEN AI

- What I asked for: 
I asked for help setting up the web app manifest, the hand-written service worker, and the install button. Specifically, I asked how to create a manifest shortcut for my personal feature ("Recently viewed") since it is just a section on the home page, not a separate route. I also asked how to test PWA shortcuts.

- What I kept, changed or rejected, and why:
I kept the service worker and install prompt code exactly as generated. I changed the shortcut URL from `/recently-viewed` to `/` because my recently viewed list lives on the home page. I also changed my testing approach from Firefox to Chrome, as the AI explained that Firefox doesn't fully support PWA installation and shortcut testing.

- One thing the AI got wrong and how I fixed it:
The AI initially told me to set the shortcut URL to `/recently-viewed`, which caused a 404 error because I didn't have a React Router route for that path. It also didn't emphasize enough in the first attempt that I had to completely uninstall the app and clear site data in DevTools to see the updated manifest shortcut.

## Week 10
- Tool(s): QWEN AI

- What I asked for: 
I asked how to replace the hand-written service worker with `vite-plugin-pwa` (Workbox), how to configure the caching strategies (like CacheFirst for menu images), and how to implement the "new version available" reload prompt. I also asked how to test the Week 10 personal feature (Recently viewed thumbnails offline).

- What I kept, changed or rejected, and why:
I kept the Workbox configuration and the `ReloadPrompt` component. I changed the testing approach for the thumbnails: the AI initially suggested using DevTools "Network: Offline", but that blocked Firestore and made the page blank. I changed it to "Server stopped" (Ctrl+C), which kept the internet alive for Firestore while the Service Worker served the shell and images.

- One thing the AI got wrong and how I fixed it:
The AI assumed my menu items already had real images to test the `menu-images` cache. It didn't realize the starter code only used letter tiles (`<div className="thumb">`), so the cache was empty and the test couldn't pass. I had to manually add real image URLs to `vendors.json`, re-seed the database, and update `MenuItemCard.jsx` and `RecentlyViewed.jsx` to actually render `<img>` tags before the Week 10 test would work.

## Week 11
- Tool(s): QWEN AI

- What I asked for: 
I asked how to turn on Firestore offline persistence, build the OfflineBanner using `useSyncExternalStore`, and handle offline orders so the UI doesn't freeze (queued writes). I also asked how to update `MenuManager.jsx` for offline vendor additions, and how to write the OfflineBanner unit test.

- What I kept, changed or rejected, and why:
I kept the `useOnlineStatus` hook and the `OfflineBanner` component. I changed the `placeOrders` function to return the promise instead of `await`ing it when offline, so the cart clears immediately. I also had to adapt the lab's `MenuManager` instructions because my file didn't have a `setSaving(true)` line — I used my existing state instead.

- One thing the AI got wrong and how I fixed it:
The AI initially suggested using `await batch.commit()` even when offline, which would freeze the UI. I had to correct it to return the promise without awaiting. It also initially forgot to include `includeMetadataChanges: true` in the `onSnapshot` listener, which is strictly required for `hasPendingWrites` to update the UI when an order syncs.