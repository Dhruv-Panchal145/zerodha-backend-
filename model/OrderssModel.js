const { model, Schema } = require("mongoose");

const OrderssSchema = new Schema({
   name: String,
   qty: Number,
   price: Number,
   mode: String,
   userId: { type: String, index: true },
});

const orderModel = new model("orders", OrderssSchema);

module.exports = { orderModel };