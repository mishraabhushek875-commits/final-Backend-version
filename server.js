import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import connectDB from './config/mongodb.js';
import connectCloudinary from './config/cloudinary.js';
import userRouter from './routes/userRouter.js';
import productRouter from './routes/productRouter.js';


//app config
const app=express();
const port =process.env.PORT || 4000
console.log(process.env.MONGODB_URL);


connectDB()//mogoose connect krne ka cfunction 
connectCloudinary()   


//middlewares
app.use(express.json())// ye use hota hai taki sare ana wala deta jo ho vo string me bdalekr aye chae ksi bhi format me ho vo 
app.use(cors())/// ye use nota hain alag alag port port pr chlane wlae frontend or backend ko connect krne ke kyuki by default vo deffrent port use krte hai isliye backend connect nhi krta frontend se 

//api endpoints
app.use('/api/user',userRouter)
app.use('/api/product',productRouter)

app.get('/',(req,res)=>{
  res.send("Api working")
})

app.listen(port,()=>console.log('Server started on PORT:'+ port))
