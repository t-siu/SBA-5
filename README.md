## Personal Blog App

A simple personal blog app built with HTML, CSS, and JavaScript. You can write, edit, and delete posts in your browser, and your posts stay saved using `localStorage`.

## How to Run

Open `index.html` in your web browser (or run it with Live Server in VS Code). Make sure `index.html`, `styles.css`, and `script.js` are in the same folder.

## Development Process & Challenges

I built the page structure first, added basic styling in `styles.css`, and then wrote the JavaScript for validation, rendering, editing, deleting, and saving posts.

* **Editing and creating in one form:** I used an `editingId` variable to track whether I was making a new post (`null`) or updating an existing one.
* **Saving arrays in `localStorage`:** `localStorage` only saves strings, so I used `JSON.stringify()` to save posts and `JSON.parse()` to load them back.
* **Fixing small bugs:** Checking error messages and matching element IDs helped fix typos and event listener mistakes as I built.

## Known Issues & Missing Features

* Posts only save in the current browser and are lost if browser storage is cleared.
* There is no confirmation prompt before deleting a post.
* There is no search bar, categories, rich text formatting, or backend database.