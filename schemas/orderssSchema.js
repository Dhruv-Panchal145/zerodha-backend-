const { Schema } = require("mongoose");

const OrderSchema = new Schema ({
   name : String,
   qty : Number,
   price : Number,
   mode:String,
   userId: { type: String, index: true },
});

module.exports = { OrderSchema };