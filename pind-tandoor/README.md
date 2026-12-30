# Pind & Tandoor (MERN)
Needs Node 20.11+ and MongoDB (local or Atlas).

    npm install
    cp server/.env.example server/.env   # set MONGODB_URI
    npm run seed                         # sample branches and dishes; wipes those collections
    npm run dev                          # site http://localhost:5173, API :4000

Production: `npm run build`, set NODE_ENV=production, `npm start`. Express serves the site and API on one port. Put it behind an HTTPS host or proxy.

Before launch: replace the sample branches, phones, hours, dishes and prices in `server/src/seed.js`.
Assumed: pay on collection or delivery, prices in whole rupees. Opening hours are shown but not enforced.

Dish photos: put JPGs in client/public/images, named like paneer-tikka.jpg.
Delivery is Rs 40, free from Rs 600 (change in orderController.js, Cart.jsx and Home.jsx). Delivery area is not checked.
Testimonials, social links and map pins are placeholders.
