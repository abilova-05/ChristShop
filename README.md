# ChristShop
Open index.html directly or select it in VS Code and choose Open with Live Server.
F5 with ChristShop Home launches index.html in Chrome. Shop links remain directly accessible.
The included output.css works without installation. To edit Tailwind CSS run npm ci and then npm run dev.
Use npm run build for a minified production stylesheet.

Optional local files in assets/images:
blog-1.jpg, 2..webp (two dots), testimonial.jpg, blog-2.jpg, blog-3.jpg.
If missing, the page requests the corresponding photos from the demo website.
Font Awesome, OpenStreetMap and remote photos need internet access.
Check permissions for template artwork before public use.

Sample customer reviews, ratings, articles and contact information are for demonstration.
Cart, wishlist and newsletter are stored in localStorage. Contact validation does not send mail.
Each product has one gift wrap choice. Adding another color updates the whole line.
