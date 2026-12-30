import mongoose from "mongoose";
import { connectDB } from "./config/db.js";
import { Branch } from "./models/Branch.js";
import { MenuItem } from "./models/MenuItem.js";
import { BranchMenuItem } from "./models/BranchMenuItem.js";

await connectDB();
await Promise.all([Branch.deleteMany(), MenuItem.deleteMany(), BranchMenuItem.deleteMany()]);

const branches = await Branch.create([
  {
    name: "CG Road",
    address: "Shop 4, Heritage Courtyard, Off CG Road, Navrangpura, Ahmedabad 380009",
    phone: "+91 79 4000 1101",
    hours: "11:30 am to 11:00 pm, daily",
    email: "cgroad@pindandtandoor.in",
    mapQuery: "CG Road Navrangpura Ahmedabad Gujarat",
  },
  {
    name: "SG Highway",
    address: "Ground Floor, Verandah Arcade, Prahlad Nagar, SG Highway, Ahmedabad 380015",
    phone: "+91 79 4000 1102",
    hours: "11:30 am to 11:00 pm, daily",
    email: "sghighway@pindandtandoor.in",
    mapQuery: "Prahlad Nagar SG Highway Ahmedabad Gujarat",
  },
  {
    name: "Sindhu Bhavan Road",
    address: "12, Kesar Pavilion, Sindhu Bhavan Road, Bodakdev, Ahmedabad 380054",
    phone: "+91 79 4000 1103",
    hours: "12:00 pm to 11:30 pm, daily",
    email: "sbr@pindandtandoor.in",
    mapQuery: "Sindhu Bhavan Road Bodakdev Ahmedabad Gujarat",
  },
]);

const rows = [
  ["Paneer Tikka", "Cottage cheese charred with peppers and onion", "From the tandoor", "veg", 280],
  ["Tandoori Chicken", "Half bird, yoghurt and chilli marinade", "From the tandoor", "non-veg", 360],
  ["Dal Makhani", "Black lentils simmered overnight with butter", "Curries", "veg", 260],
  ["Sarson da Saag", "Mustard greens finished with white butter", "Curries", "veg", 250],
  ["Butter Chicken", "Tandoori chicken in a tomato and butter gravy", "Curries", "non-veg", 380],
  ["Amritsari Kulcha", "Stuffed potato bread, served with chole", "Breads", "veg", 190],
  ["Butter Naan", "Leavened bread from the clay oven", "Breads", "veg", 60],
  ["Sweet Lassi", "Thick churned yoghurt", "Drinks", "veg", 110],
];
const dishes = await MenuItem.create(rows.map(([name, description, category, diet, basePrice]) =>
  ({
  name, description, category, diet, basePrice,
  image: `/images/${name.toLowerCase().replaceAll(" ", "-")}.jpg`,
  featured: ["Paneer Tikka", "Dal Makhani", "Butter Chicken"].includes(name),
  spicy: ["From the tandoor", "Curries"].includes(category),
  extras: category === "Curries" ? [{ name: "Extra butter", price: 30 }] : category === "Drinks" ? [] : [{ name: "Mint chutney", price: 20 }],
})));

await BranchMenuItem.create(branches.flatMap((b, bi) => dishes.map((d, di) => ({
  branchId: b._id, menuItemId: d._id,
  price: d.basePrice + (bi === 1 ? 10 : 0),
  available: !((bi === 1 && di === 3) || (bi === 2 && di === 1)),
}))));

console.log("Seeded");
await mongoose.disconnect();
