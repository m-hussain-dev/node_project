const express = require("express");
const cors = require("cors");
const connectDB = require("./config/Db"); // make sure file name matches (db.js not Db.js)
const userRoutes = require("./routes/UserRoutes"); // same for file name (userRoutes.js not UserRoutes.js)

// ✅ Connect MongoDB
connectDB();

const app = express();

// ✅ CORS middleware (before routes)
app.use(
  cors({
    origin: "http://localhost:5173", // frontend URL
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type"],
  })
);

// ✅ Body parser
app.use(express.json());

// ✅ Routes
app.use("/api/users", userRoutes);
// app.use("api/product" userRoutes);

// ✅ Server
const PORT = 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
// const express = require("express");
// const app = express();

// const mongoose = require("mongoose");
// const PORT = 3000;
// const users = require("./MOCK_DATA.json");

// //Schema
// const userSchema = new mongoose.Schema({
//   firstName: {
//     type: String,
//     required: true,
//   },
//   lastName: {
//     type: String,
//   },
//   email: {
//     type: String,
//     required: true,
//     unique: true,
//   },

//   jobTitle: {
//     type: String,
//   },
//   gender: {
//     type: String,
//   },
// });

// mongoose
//   .connect("mongodb://127.0.0.1:27017/youtube-app")
//   .then(() => console.log("Mongoose Connected "))
//   .catch((err) => console.log("Mongo Error", err));

// const User = mongoose.model("user", userSchema);
// app.use(express.json());
// app.post("/users", async (req, res) => {
//   try {
//     const body = req.body;

//     // Basic validation
//     if (!body.firstName || !body.email) {
//       return res
//         .status(400)
//         .json({ error: "First name and email are required" });
//     }

//     // Create new user
//     const newUser = new User({
//       firstName: body.firstName,
//       lastName: body.lastName,
//       email: body.email,
//       jobTitle: body.jobTitle,
//       gender: body.gender,
//     });

//     // Save to DB
//     await newUser.save();

//     return res
//       .status(201)
//       .json({ message: "User created successfully", user: newUser });
//   } catch (err) {
//     console.error(err);
//     return res.status(500).json({ error: "Internal Server Error" });
//   }
// });

// // Routes

// // app.get("/users", (req, res) => {
// //   return res.json(users);
// // });

// app.get("/contact", (req, res) => {
//   res.json(users);
// });

// app.get("/users/api", (req, res) => {
//   const html = `
//   <ol>
//   ${users.map((user) => `<li>${user.first_name}</li>`).join("")}
//   </ol>
//   `;
//   res.send(html);
// });

// app.get("/users/api/:id", (req, res) => {
//   const id = Number(req.params.id);
//   const user = users.find((user) => user.id === id);
//   return res.json(user);
// });

// // app.get("/users/:id", (req, res) => {
// //   const id = Number(req.params.id);
// //   const user = users.find((user) => user.id === id);
// //   return res.json(user);
// // });

// app
//   .route("/users/:id")
//   .get((req, res) => {
//     const id = Number(req.params.id);
//     const user = users.find((user) => user.id === id);
//     return res.json(user);
//   })
//   .patch((req, res) => {
//     return res.json({ status: "pending" });
//   })
//   .delete((req, res) => {
//     res.json({ status: "pending" });
//   });

// app.post("/api", (req, res) => {
//   return res.json({ status: "pending" });
// });

// app.listen(PORT, () => {
//   console.log("Server started at Port 3000");
// });
