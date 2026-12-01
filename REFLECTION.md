# Week 1 reflection

Answer each question in 1–3 sentences, in your own words.

1. What is the difference between building a UI imperatively (plain DOM code) and declaratively (React)?
=Imperative code tells the browser step-by-step how to update the DOM, while declarative code (React) just describes what the UI should look like based on the current state, and React handles the updates automatically.

2. Why must a component name start with a capital letter?
=React uses capital letters to distinguish custom components from regular HTML tags. If a tag starts with a lowercase letter, React treats it as a built-in HTML element like <div>.

3. What does a fragment <>...</> do, and why not just use a <div>?
=A fragment groups elements together without adding an extra wrapper node to the actual HTML DOM. Using a <div> would add unnecessary nesting, which can break CSS layouts and make the DOM harder to read.

4. Name one benefit of splitting the UI into small components.
=It makes your code reusable, so you can use the same component in multiple places without rewriting it. It also makes the app much easier to read, debug, and maintain since each component only handles one small part of the UI.

# Week 3 reflection

1. Rename vendors.json to break the URL: does the error message and Try again button appear?
=Yes. The fetch fails, triggering the .catch() block. This sets the error state, which renders the <ErrorMessage> component containing the error text and the "Try again" button.

2. Submit an empty form: do all three errors show?
=Yes. The validate function checks all rules. Since the name is < 3 characters, no mahallah is selected, and no pickup time is chosen, it returns an error for all three, which are then displayed below their respective inputs.

3. Add the same item twice: one line with qty 2?
=Yes. The handleAddToCart function uses .find() to check if the item already exists in the cart. If it does, it uses .map() to increase the qty of that existing line by 1, rather than adding a duplicate row.

# Week 6 reflection

1. Explain, step by step, what happens from the moment you click Place order until the new order appears on your Orders page. Name the functions in your own code that run, and say why you never call setOrders yourself.

= When I click the "Place order" button, it triggers the handlePlaceOrder function inside my CartPage.jsx. This function calls the placeOrders function from my services/orders.js file, which uses Firestore's writeBatch to save the order details and a serverTimestamp into the orders collection. Once the batch is committed, the cart is cleared and the page navigates to the orders route. On the Orders page, the useMyOrders hook is already running in the background. This hook uses the subscribeToMyOrders function, which sets up an onSnapshot listener to watch the orders collection for my specific studentUid. I never have to manually call setOrders after placing an order because onSnapshot is a real-time listener. As soon as the new document is written to Firestore, the listener automatically detects the change and updates the state, making the new order appear on the screen instantly.

2. Why is orders a top-level collection, and why does each order copy vendorName and each item’s name and price instead of storing only IDs?

= The orders collection is kept at the top level because it needs to be queried easily by different users, like students looking for their own orders or vendors looking for their incoming orders. If we made it a subcollection under vendors, it would be very difficult for a student to fetch all their orders across multiple different shops in one single query. As for copying the vendorName, item names, and prices instead of just saving their IDs, it is mainly for historical accuracy. If a vendor changes their shop name or updates the price of a menu item next week, we don't want the student's old receipt to change. By saving a snapshot of the data at the exact moment of purchase, the order document becomes a permanent, self-contained record that doesn't rely on fetching other documents just to display a simple receipt.

3. Your personal feature: which Firestore path and fields hold its data, and which line of your code reads it? Paste that line

= For my personal feature, the Recently Viewed items, the data is stored in a top-level collection called recent. Each document in this collection is named after the user's unique ID (uid), so the path is recent/{uid}. Inside each document, there is a single array field called items that holds up to five objects, with each object containing the item's id, name, price, and vendorId. To read this data live, my code uses the onSnapshot function inside the subscribeToRecent function in my src/services/recent.js file. The specific line of code that reads the data from the database is:
return onSnapshot(doc(db, 'recent', uid), (snap) => onData(snap.exists() ? snap.data().items ?? [] : []), onError)
This line listens for any changes to that specific user's document and automatically passes the items array to my React component so the UI updates in real time.