import mongoose from "mongoose";

const connectDB = async () => {
  try {
    await mongoose.connect("mongodb://localhost:27017/mydatabase");
    console.log("MongoDB connected successfully");
  } catch (err) {
    console.error("MongoDB connection error:", err);
  }
};
connectDB();

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  price: {
    type: Number,
    required: true,
  },
  category: {
    type: String,
    required: true,
  },
  stock: {
    type: Number,
    required: true,
  },
  ratings: {
    type: Number,
    min: 0,
    max: 5,
  },
  tags: {
    type: [String],
    default: [],
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

const productModel = mongoose.model("Product", productSchema);

async function createProduct() {
  const products = await productModel.insertMany(
    db.products.insertMany([
      {
        name: "Gaming Laptop",
        price: 85999,
        category: "Computers",
        stock: 30,
        ratings: 4.9,
        tags: ["gaming", "laptop"],
        isAvailable: true,
      },
      {
        name: "Wireless Mouse",
        price: 799,
        category: "Electronics",
        stock: 120,
        ratings: 4.5,
        tags: ["computer", "accessory"],
        isAvailable: true,
      },
      {
        name: "Mechanical Keyboard",
        price: 2499,
        category: "Electronics",
        stock: 80,
        ratings: 4.8,
        tags: ["gaming", "keyboard"],
        isAvailable: true,
      },
      {
        name: "iPhone 16",
        price: 79999,
        category: "Mobiles",
        stock: 15,
        ratings: 4.7,
        tags: ["apple", "mobile"],
        isAvailable: true,
      },
      {
        name: "Samsung S24",
        price: 69999,
        category: "Mobiles",
        stock: 0,
        ratings: 4.6,
        tags: ["samsung", "android"],
        isAvailable: false,
      },
      {
        name: "Smart Watch",
        price: 4999,
        category: "Wearables",
        stock: 45,
        ratings: 4.2,
        tags: ["fitness", "smartwatch"],
        isAvailable: true,
      },
      {
        name: "Bluetooth Speaker",
        price: 2999,
        category: "Electronics",
        stock: 60,
        ratings: 4.3,
        tags: ["audio", "bluetooth"],
        isAvailable: true,
      },
      {
        name: "Gaming Headphones",
        price: 3499,
        category: "Accessories",
        stock: 25,
        ratings: 4.8,
        tags: ["gaming", "audio"],
        isAvailable: true,
      },
      {
        name: "USB Cable",
        price: 299,
        category: "Accessories",
        stock: 200,
        ratings: 3.9,
        tags: ["charging", "cable"],
        isAvailable: true,
      },
      {
        name: "Power Bank",
        price: 1499,
        category: "Electronics",
        stock: 0,
        ratings: 4.1,
        tags: ["charging", "portable"],
        isAvailable: false,
      },
      {
        name: "Dell Monitor",
        price: 12999,
        category: "Computers",
        stock: 18,
        ratings: 4.5,
        tags: ["monitor", "office"],
        isAvailable: true,
      },
      {
        name: "Webcam",
        price: 1999,
        category: "Accessories",
        stock: 35,
        ratings: 4.0,
        tags: ["camera", "office"],
        isAvailable: true,
      },
      {
        name: "Gaming Chair",
        price: 15999,
        category: "Furniture",
        stock: 12,
        ratings: 4.7,
        tags: ["gaming", "chair"],
        isAvailable: true,
      },
      {
        name: "Office Desk",
        price: 8999,
        category: "Furniture",
        stock: 8,
        ratings: 4.2,
        tags: ["office", "desk"],
        isAvailable: true,
      },
      {
        name: "Tablet",
        price: 24999,
        category: "Mobiles",
        stock: 22,
        ratings: 4.4,
        tags: ["android", "tablet"],
        isAvailable: true,
      },
      {
        name: "Printer",
        price: 6999,
        category: "Computers",
        stock: 10,
        ratings: 3.8,
        tags: ["office", "printing"],
        isAvailable: true,
      },
      {
        name: "SSD 1TB",
        price: 6499,
        category: "Computers",
        stock: 50,
        ratings: 4.9,
        tags: ["storage", "computer"],
        isAvailable: true,
      },
      {
        name: "Smart TV",
        price: 45999,
        category: "Electronics",
        stock: 5,
        ratings: 4.6,
        tags: ["smart", "entertainment"],
        isAvailable: true,
      },
      {
        name: "Running Shoes",
        price: 2999,
        category: "Fashion",
        stock: 40,
        ratings: 4.3,
        tags: ["sports", "shoes"],
        isAvailable: true,
      },
      {
        name: "Backpack",
        price: 1299,
        category: "Fashion",
        stock: 65,
        ratings: 4.1,
        tags: ["travel", "bag"],
        isAvailable: true,
      },
    ]),
  );

  console.log(products);
}

async function CRUD() {
  //find command
  var document = await productModel.findOne({
    name: "Wireless Mouse",
  });
  console.log(document);

  document = await productModel.find({
    price: { $gt: 800 },
  });
  console.log(document);

  // update

  document = await productModel.updateOne(
    {
      name: "wireless muse",
    },
    {
      $set: {
        price: 1001,
      },
    },
  );

  //replace

  const result = await productModel.replaceOne(
    { name: "Gaming Laptop" },
    {
      name: "Gaming Laptop",
      price: 85999,
      category: "Computers",
      stock: 300,
      ratings: 4.9,
      tags: ["gaming", "laptop"],
      createdAt: new Date(),
    },
    { upsert: true },
  );

  document = await productModel.find();

  console.log(document);
}

//comparision operators
async function CMOP() {
  //$eq
  var document = await productModel.find({
    price: { $eq: 1001 },
  });

  console.log(document);

  document = await productModel.find({
    price: { $gt: 20000 },
  });
  console.log(document);

  document = await productModel.find({
    tags:{$in:["gamig","laptop"]}
  })
  console.log(document);
}
CMOP();


async function Logical(){
  var product = await productModel.find({
    $and :[
      {category:"Electronics"},
      {ratings:4.9}
    ]
  })
  console.log("product is")
  console.log(product)

}

Logical();
