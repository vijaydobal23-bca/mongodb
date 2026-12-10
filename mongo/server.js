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

async function createProducts() {
  const products = await productModel.insertMany([
    {
      name: "Wireless Mouse",
      price: 799,
      category: "Electronics",
      stock: 120,
      ratings: 4.5,
      tags: ["computer", "accessory"],
      createdAt: new Date("2026-01-10")
    },
    {
      name: "Mechanical Keyboard",
      price: 2499,
      category: "Electronics",
      stock: 80,
      ratings: 4.8,
      tags: ["gaming", "keyboard"],
      createdAt: new Date("2026-02-15")
    },
    {
      name: "Gaming Laptop",
      price: 85999,
      category: "Computers",
      stock: 30,
      ratings: 4.9,
      tags: ["gaming", "laptop"],
      createdAt: new Date("2026-03-20")
    },
    {
      name: "USB Cable",
      price: 299,
      category: "Accessories",
      stock: 200,
      ratings: 4.1,
      tags: ["usb", "cable"],
      createdAt: new Date("2026-04-05")
    },
    {
      name: "Monitor",
      price: 15999,
      category: "Electronics",
      stock: 45,
      ratings: 4.7,
      tags: ["display", "computer"],
      createdAt: new Date("2026-05-12")
    },
    {
      name: "Smartphone",
      price: 25999,
      category: "Mobiles",
      stock: 65,
      ratings: 4.6,
      tags: ["mobile", "android"],
      createdAt: new Date("2026-06-18")
    },
    {
      name: "Headphones",
      price: 1999,
      category: "Accessories",
      stock: 150,
      ratings: 4.3,
      tags: ["audio", "wireless"],
      createdAt: new Date("2026-07-22")
    },
    {
      name: "Gaming Mouse",
      price: 1499,
      category: "Electronics",
      stock: 90,
      ratings: 4.6,
      tags: ["gaming", "mouse"],
      createdAt: new Date("2026-08-30")
    }
  ]);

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



async function Logical() {
  var product = await productModel.find({
    $and: [
      { price: { $gt: 10000 } },
      { category: "Computers" }
    ]
  });

  console.log("product is");
  console.log(product);

  product = await productModel.find({
    $or:[
      {category:"Computers"},
      {category : "Electronics"}
    
    ]
  })

  console.log(product)
}




async function shapingResult() {
  // Sort by price ascending, then ratings ascending
  var product = await productModel.find()
    .sort({ price: 1, ratings: 1 });

  console.log("Ascending Sort:");
  console.log(product);

  // Sort descending, skip first 3, get next 3
  var product = await productModel.find()
    .sort({ price: -1 })
    .skip(3)
    .limit(3);

  console.log("Pagination:");
  console.log(product);
}

async function Aggrigate() {
  var product = await productModel.aggregate([
    {
      $match: { category: "Electronics" }
    }
  ]);

  console.log("Aggregation Result:");
  console.log(product);

  product = await productModel.aggregate([
    {
      $match:{category:"Electronics"}
    },

    {
      $project:{name:1 , ratings:1}
    }
  ])

  product =  await productModel.aggregate([
    {
      $group: {
        _id: null,
        averagePrice: { $avg: "$price" }
      }
    }
  ]);

  product = await productModel.aggregate([
    {
      $sort:{price:1}
    },
    {
      $limit:3
    },{
      $skip:3
    }
  ])


  console.log(product)
}


async function aggrigationAccumators(){
   var product = await productModel.aggregate([
    {
      $match:{category:"Electronics"}
    },
    {
      $group:{
        _id:null,
        avgRatings:{$avg:"$ratings"}
      }
    }
   ])


   product = await productModel.aggregate([
    {
      $group:{
        _id:null,
        maxPrise:{$max:"$price"}
      }
    }
   ])

   console.log(product)
}
 
aggrigationAccumators();
