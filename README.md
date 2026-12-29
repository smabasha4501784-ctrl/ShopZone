# ShopZone — Complete Frontend Shopping Project

A portfolio-style shopping website built with HTML, CSS and vanilla JavaScript.

## Features
- Responsive homepage and category navigation
- 30 sample products with product photos
- Product catalogue with live search, category filters, price filters, rating filters and sorting
- Product details pages
- Add to cart from homepage, catalogue and product details
- Increase/decrease quantity and remove cart items
- Automatic subtotal, delivery, discount and final total
- Cart persistence using browser Local Storage

## Run in VS Code
1. Extract `ShopZone-Complete.zip`.
2. Open the extracted `ShopZone-Complete` folder in VS Code.
3. Install the **Live Server** extension if it is not installed.
4. Right-click `index.html` and choose **Open with Live Server**.
5. Use the navigation to open Products and Cart.

## Sample pricing rules
- Delivery charge: ₹40 when subtotal is below ₹499.
- Free delivery: subtotal of ₹499 or more.
- Discount: 5% when subtotal is ₹1,000 or more.
- Final total = subtotal + delivery − discount.

## Images and data
Product and banner photos are loaded from Unsplash image URLs. An internet connection is required to display these images. Product names, prices, discounts and ratings are sample demo data, not live inventory or real offers.

## Important
This is a frontend demonstration. Local Storage is browser-specific and is not secure account storage. Checkout is a placeholder; no real orders or payments are processed.
