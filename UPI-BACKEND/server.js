const dotenv = require("dotenv");
dotenv.config();

const dns=require("dns");
dns.setServers(["1.1.1.1","8.8.8.8"]);
const app = require("./app");
const connectDB = require("./config/db");

const PORT = process.env.PORT || 5000;

// Connect to the database, then start the server
connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`FinGuard AI backend running on port ${PORT}`);
  });
});
