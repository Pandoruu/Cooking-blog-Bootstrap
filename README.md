# Bep Nha - Cooking Knowledge Blog (Bootstrap)

A static Bootstrap website for sharing cooking recipes, kitchen tips, and blog posts.

## Pages

- index.html: Home
- recipes.html: Recipe list
- tips.html: Kitchen tips
- posts.html: Blog posts
- contact.html: Contact

## Folder Structure

- assets/css/style.css: Additional styles
- assets/js/main.js: Small scripts (e.g., update current year)
- assets/images: Illustrations (see `assets/images/README.txt`)

## Bootstrap Components Used

- Navbar, grid, buttons, forms, cards, badges, list-group, breadcrumb.
- Carousel: hero slideshow on the home page.
- Offcanvas: recipe filters on the recipes page.
- Accordion: FAQ section on the tips page.
- Alert: small notice on the posts page.
- Modal: confirmation dialog on the contact page.

## Custom JS Functions

- Update current year: find `#current-year` and set the current year so the footer stays up to date.
- Load more recipes: handle `#load-more-recipes`, reveal each `.recipe-row`, then scroll to the newly shown row.
- Load more posts: handle `#load-more-posts`, reveal each `.post-row`, then scroll to the newly shown row.

## How to Open

Open `index.html` directly in your browser.

## Notes

- Bootstrap is loaded via CDN, no extra installation required.
- To change colors or typography, edit `assets/css/style.css`.
