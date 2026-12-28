import "dotenv/config";
import app from "./app.js";
import connectDB from "./database/db.js";
const port=process.env.PORT || 8000;
async function start() {
  if (!process.env.SECRET_KEY || process.env.SECRET_KEY.length < 32) throw new Error("Configure a random SECRET_KEY of at least 32 characters.");
  await connectDB();
  app.listen(port,"127.0.0.1",()=>console.log("Expense Tracker API listening on port "+port));
}
start().catch(error=>{console.error("Startup failed:",error.name);process.exitCode=1;});
