import express from "express";
import dotenv from "dotenv";
import {initDB} from "../src/config/db.js";
//import rateLimiter from "./middleware/rateLimiter.js";
import transactionsRoute from "./routes/transactionRoutes.js"
dotenv.config();

const app=express();
//this is middleware which will destructure the req and extract the elemts 
//we added the rate limmiter here so no one burden your website redis databse  
//app.use(rateLimiter);
app.use(express.json());

const PORT= process.env.PORT || 5001 ;
// app.get("/",(req,res)=>{
//     res.send("its working");
// })
// app.get("/home",(req,res)=>{
//     res.send("this is the home page ")
// })
//putting :userid tell it is dynamic 
//to health check the api 
app.get("/health",(req,res)=>{
    res.send("its working ")
})

//this will use all routes from the transactionroute file this is given default value add on to this  file 
app.use("/api/transactions",transactionsRoute)


//its to if you wanna add more route s to your application like the adding and deleting the product on the store you can just simply put it here and create a file 
// app.use("/api/products",productRoute);


//if database itillsled then only yoou can run the server
initDB().then(()=>{
    app.listen(PORT,()=>{
    console.log("server is running on port:",PORT);
})
})