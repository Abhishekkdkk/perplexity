import express from "express";
import { signup, signin } from "../controllers/auth.controller.js";
import verifyjwt from "../middlewares/auth.middleware.js";

const r = express.Router();

r.post("/signup", signup);
r.post("/signin", signin);
r.post("/sync-user", verifyjwt, async (req, res) => {
  try {
    res.status(200).json({
      user: req.user,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      error: "Failed to sync user",
    });
  }
});
// r.get("/test", verifyjwt,(req,res)=>{
//     return res.status(201).json({
//         message:"authentication success"
//     });
// });

export default r;
