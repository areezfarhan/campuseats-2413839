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

# Week 7 reflection

1. Copy one rule from your firestore.rules (the order or the menu rule) and explain it line by line: who is allowed, and which
condition stops everyone else.

= Here is the rule for the menu subcollection:

match /vendors/{vendorId}/menu/{itemId} {
  allow read: if true;
  allow write: if isAdmin() || (signedIn() && vendorOwner(vendorId) == request.auth.uid);
}

The first line (allow read: if true;) means that anyone, including unauthenticated users, can read the menu items. This is necessary so that students can view the food options to place orders. The second line restricts who can create, update, or delete menu items. It uses an || (OR) operator to allow two types of users. First, isAdmin() checks if the user's role in the database is 'admin', giving them full control. Second, it checks if the user is signedIn() AND if their unique user ID (request.auth.uid) matches the ownerUid of the parent vendor document (retrieved via the vendorOwner helper function). This ensures that only the specific vendor who owns the stall can manage their own menu, stopping everyone else.

2. For users, vendors, menu and orders: who can read and who can write each one, according to your rules?

= According to the security rules, the permissions for each collection are strictly defined by user roles and document ownership. For the users collection, only the specific user or an admin can read the data; users can create their own profiles as students and update their own data as long as they do not change their assigned role, while only admins can delete users. For the vendors collection, anyone can read a vendor's details if the stall is approved, though admins and the specific owner can always read it; students can create a vendor application (which must be set to unapproved), admins can delete them, and owners can update their own stall's details without changing the approval status or ownership. For the menu subcollection, reading is completely public to anyone, but only admins or the specific vendor owner have write permissions to add, update, or delete items. Finally, for the orders collection, reading is restricted to the student who placed the order, the vendor owner, or an admin; students can create new orders (which must start with a 'Received' status), vendors can update the order status, and students can update the pickup time or delete the order, but only while the status remains 'Received'.

3. Why is hiding the vendor buttons in React not enough to stop a student changing a menu price? What actually stops it?

= Hiding buttons in React only controls the User Interface (UI); it does not secure the database. Any student can open their browser's Developer Tools (F12), inspect the Firebase configuration, and write custom JavaScript to directly call Firestore functions like updateDoc() to change a menu price. Because React runs entirely on the client's computer, a malicious user can easily bypass the hidden UI. What actually stops them is the Firestore Security Rules. These rules are deployed to Google's servers and evaluate every single read and write request in real-time. Even if a student bypasses the React UI and sends a direct request to the database, the security rules will reject it with a permission-denied error because the student's UID does not match the vendor's ownerUid.