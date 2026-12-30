import { app } from "./app.js";
import { connectDB } from "./config/db.js";

await connectDB();
const port = Number(process.env.PORT) || 4000;
app.listen(port, () => console.log(`API on :${port}`));
