const dns = require("dns");
dns.setDefaultResultOrder("ipv4first");
dns.setServers(["8.8.8.8", "8.8.4.4"]);
require("dotenv").config();
const mongoose = require("mongoose");

const { orderModel: holdingmodel } = require("./model/orderModel");
const { orderModel: ordersmodel } = require("./model/OrderssModel");

const userId = process.argv[2];
if (!userId) {
  console.log("Usage: node migrate.js <userId>");
  process.exit(1);
}

mongoose.connect(process.env.MONGO_URL).then(async () => {
  const h = await holdingmodel.updateMany({ userId: { $exists: false } }, { $set: { userId } });
  const o = await ordersmodel.updateMany({ userId: { $exists: false } }, { $set: { userId } });
  console.log("holdings updated:", h.modifiedCount, "| orders updated:", o.modifiedCount);
  process.exit(0);
});   