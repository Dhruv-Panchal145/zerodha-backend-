const dns = require('dns');
dns.setDefaultResultOrder('ipv4first');
dns.setServers(['8.8.8.8', '8.8.4.4']);

require('dotenv').config();

const express = require("express");
const mongoose = require("mongoose");
const bodyparser = require("body-parser");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const authRoute = require("./routes/AuthRoute");


const { orderModel: holdingmodel } = require("./model/orderModel");       // holdings
const { positionsModel: positionmodel } = require("./model/positionsModel"); 
const { orderModel: ordersmodel } = require("./model/OrderssModel");   
const UserModel = require("./model/UserModel");
const { requireAuth } = require("./middlewares/AuthMiddleware");

const app = express();
const PORT = process.env.PORT || 3002;

app.use(
  cors({
    origin: [
      "http://localhost:3000",
      "http://localhost:3001",
      "https://zerodha-frontend-lovat.vercel.app",      
      "https://zerodha-dashboard-two-orpin.vercel.app"  
    ],
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  })
);
app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));


app.get("/", async(req,res) => {
 res.send("path is working");
})

app.get("/health", (req, res) => {
  res.status(200).send("ok");
});

// app.get("/addHolding", async(req,res) => {
//      let tempHolding =  await [
//   {
//     name: "BHARTIARTL",
//     qty: 2,
//     avg: 538.05,
//     price: 541.15,
//     net: "+0.58%",
//     day: "+2.99%",
//   },
//   {
//     name: "HDFCBANK",
//     qty: 2,
//     avg: 1383.4,
//     price: 1522.35,
//     net: "+10.04%",
//     day: "+0.11%",
//   },
//   {
//     name: "HINDUNILVR",
//     qty: 1,
//     avg: 2335.85,
//     price: 2417.4,
//     net: "+3.49%",
//     day: "+0.21%",
//   },
//   {
//     name: "INFY",
//     qty: 1,
//     avg: 1350.5,
//     price: 1555.45,
//     net: "+15.18%",
//     day: "-1.60%",
//     isLoss: true,
//   },
//   {
//     name: "ITC",
//     qty: 5,
//     avg: 202.0,
//     price: 207.9,
//     net: "+2.92%",
//     day: "+0.80%",
//   },
//   {
//     name: "KPITTECH",
//     qty: 5,
//     avg: 250.3,
//     price: 266.45,
//     net: "+6.45%",
//     day: "+3.54%",
//   },
//   {
//     name: "M&M",
//     qty: 2,
//     avg: 809.9,
//     price: 779.8,
//     net: "-3.72%",
//     day: "-0.01%",
//     isLoss: true,
//   },
//   {
//     name: "RELIANCE",
//     qty: 1,
//     avg: 2193.7,
//     price: 2112.4,
//     net: "-3.71%",
//     day: "+1.44%",
//   },
//   {
//     name: "SBIN",
//     qty: 4,
//     avg: 324.35,
//     price: 430.2,
//     net: "+32.63%",
//     day: "-0.34%",
//     isLoss: true,
//   },
//   {
//     name: "SGBMAY29",
//     qty: 2,
//     avg: 4727.0,
//     price: 4719.0,
//     net: "-0.17%",
//     day: "+0.15%",
//   },
//   {
//     name: "TATAPOWER",
//     qty: 5,
//     avg: 104.2,
//     price: 124.15,
//     net: "+19.15%",
//     day: "-0.24%",
//     isLoss: true,
//   },
//   {
//     name: "TCS",
//     qty: 1,
//     avg: 3041.7,
//     price: 3194.8,
//     net: "+5.03%",
//     day: "-0.25%",
//     isLoss: true,
//   },
//   {
//     name: "WIPRO",
//     qty: 4,
//     avg: 489.3,
//     price: 577.75,
//     net: "+18.08%",
//     day: "+0.32%",
//   },
// ];

// const saves = tempHolding.map((item) => {
//     const newHolding = new holdingmodel({
//         name: item.name,
//         qty: item.qty,
//         avg: item.avg,
//         price: item.price,
//         net: item.net,
//         day: item.day,
//         isLoss: item.isLoss || false,  // ✅ include isLoss
//     });
//     return newHolding.save();
// });

// await Promise.all(saves);  // ✅ wait for all saves to complete
// res.send("data sent to the database");
// });




// app.get("/addpositions", async(req,res) => {
//      let tempPostions = [
//   {
//     product: "CNC",
//     name: "EVEREADY",
//     qty: 2,
//     avg: 316.27,
//     price: 312.35,
//     net: "+0.58%",
//     day: "-1.24%",
//     isLoss: true,
//   },
//   {
//     product: "CNC",
//     name: "JUBLFOOD",
//     qty: 1,
//     avg: 3124.75,
//     price: 3082.65,
//     net: "+10.04%",
//     day: "-1.35%",
//     isLoss: true,
//   },
// ];  

// const saves = tempPostions.map((item) => {
//   const newPostion = new positionmodel({
//     product: item.product,  
//     name: item.name,
//     qty: item.qty,
//     avg: item.avg,
//     price: item.price,
//     net: item.net,
//     day: item.day,
//     isLoss: item.isLoss,
// });
//     return newPostion.save();
// });

// await Promise.all(saves);  // ✅ wait for all saves to complete
// res.send(" positions data added");

// });

// fatching the holding all the data using the thunder and mongodb find({}) comammand
app.get("/allholding", requireAuth, async (req, res) => {
  res.json(await holdingmodel.find({ userId: req.userId }));
});

 app.get("/allposition", requireAuth,async(req,res) => {
   let allPosition =  await positionmodel.find({});
   res.json(allPosition);
 });

app.post("/newOrder", requireAuth, async (req, res) => {
  try {
    const { name } = req.body;
    const qty = Number(req.body.qty);
    const price = Number(req.body.price);
    const userId = req.userId;

    if (!name || !(qty > 0) || !(price > 0)) {
      return res.status(400).json({ message: "Valid qty aur price daalo" });
    }

    const user = await UserModel.findById(req.userId);
    const cost = qty * price;
    if (user.funds < cost) {
      return res.status(400).json({
        message: `Funds kam hain. Available ₹${user.funds.toFixed(2)}, required ₹${cost.toFixed(2)}`,
      });
    }

    await new ordersmodel({ name, qty, price, mode: "BUY", userId }).save();

    const existing = await holdingmodel.findOne({ name, userId });
    if (existing) {
      const newQty = existing.qty + qty;
      const newAvg = (existing.avg * existing.qty + price * qty) / newQty;
      await holdingmodel.updateOne({ name, userId }, { $set: { qty: newQty, avg: newAvg, price } });
    } else {
      await new holdingmodel({
        name, qty, avg: price, price,
        net: "0.00%", day: "0.00%", isLoss: false,userId 
      }).save();
    }

    user.funds = +(user.funds - cost).toFixed(2);
    await user.save();

    res.json({ message: "Order placed successfully!", funds: user.funds });
  } catch (err) {
    console.error("Order error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

app.get("/allorders", requireAuth, async (req, res) => {
  res.json(await ordersmodel.find({ userId: req.userId }));
});

app.get("/funds", requireAuth, async (req, res) => {
  const user = await UserModel.findById(req.userId);
  if (!user) return res.status(404).json({ message: "User not found" });
  res.json({ available: +user.funds.toFixed(2) });
}); 

app.post("/sellOrder", requireAuth, async (req, res) => {

  const userId = req.userId;

  try {
    const { name } = req.body;
    const qty = Number(req.body.qty);
    const price = Number(req.body.price);

    if (!name || !(qty > 0) || !(price > 0)) {
      return res.status(400).json({ message: "Valid qty aur price daalo" });
    }

    const holding = await holdingmodel.findOne({ name, userId});
    if (!holding) {
      return res.status(404).json({ message: `${name} holding mein nahi hai!` });
    }
    if (qty > holding.qty) {
      return res.status(400).json({ message: `Sirf ${holding.qty} quantity available hai!` });
    }

    await new ordersmodel({ name, qty, price, mode: "SELL", userId}).save();

    if (qty === holding.qty) {
      await holdingmodel.deleteOne({ name, userId});
    } else {
      await holdingmodel.updateOne({ name, userId}, { $inc: { qty: -qty } });
    }

    const user = await UserModel.findById(userId);
    user.funds = +(user.funds + qty * price).toFixed(2);
    await user.save();

    res.json({ message: "Sell order placed successfully!", funds: user.funds });
  } catch (err) {
    console.error("Sell error:", err);
    res.status(500).json({ message: "Server error" });
  }
});


const BASE = {
  INFOSYS: 541.15, ITC: 207.9, KPITTECH: 266.45, "M&M": 779.8, RELIANCE: 2112.4,
  SBIN: 430.2, HINDUNILVR: 2417.4, HDFCBANK: 1522.35, TCS: 3194.8,
  WIPRO: 577.75, SGBMAY29: 4719, TATAPOWER: 124.15,
  EVEREADY: 312.35, JUBLFOOD: 3082.65,
};
const livePrices = {};
const tick = () => {
  Object.entries(BASE).forEach(([n, p]) => {
    livePrices[n] = +(p * (1 + (Math.random() * 2 - 1) / 100)).toFixed(2);
  });
};
tick();
setInterval(tick, 2000);
app.get("/prices", (req, res) => res.json(livePrices));

app.use("/", authRoute);









mongoose.connect(process.env.MONGO_URL)
.then(async () => {
    console.log("MongoDB Connected");

 await UserModel.syncIndexes();

    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
})
.catch((err) => {
    console.error("MongoDB Error:");
    console.error(err);
});