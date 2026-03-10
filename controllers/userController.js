import userModel from "../models/userModel.js";
import validator from "validator";
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'




const createToken=(id)=>{
  return jwt.sign({id},process.env.JWT_SECRET)
}

//ROUTE FOR USEE LOGIN
const loginUser=async (req,res)=>{
  try{
//dta lo 
  const {email,password}=req.body;
  //verify kro user ko hai register ya nhi 
  const user =await  userModel.findOne({email});
  //agr nhi to messge send krdo 
  if(!user){
    return
    res.json({success:true,token})
  }
//comapsre krenge password ko uske liye function bnayegd 
const isMatch=await bcrypt.compare(password,user.password);
//agr  ho ot mesga dedo credentials ka 
if(isMatch){
  
  const token=createToken(user._id)
   res.json({success:true,token})
}
else {
  res.json({success:false,message:'Invalid credentials'})
}

  } catch(error){
    console.log(error)
    res.json({success:false,message:error.message})
  }
}

//RPUTE FOR REGISTER USER
const registerUser=async(req,res)=>{

try{
const { name, email,password}=req.body;// 1 isme humne data jo user se arha hoga usko leliya req.body se destructure kridy a data ko 

const exists=await userModel.findOne({email});//email niklaege phle chek krneke liye 
//check krnege user exist to nhi  krta 
if(exists){
  return res.json({success:false,message:"use already exits"})
}
//validate email format &strong password 
if(!validator.isEmail(email)){
  return res.json({succes:false,message:"pleas enetr a valid email"})
} 

if(password.length < 8){
  return res.json({success:false,message:"please enter a strong password"})
}

//has krneg password ko iski security ka level denge 
const salt=await bcrypt.genSalt(10)
const hashedPassword=await bcrypt.hash(password,salt)
//new user bnao purane model ke User se 
const newUser=new userModel({
  name,
  email,
  password:hashedPassword
})

//save kravdo isko datbase me 
const user=await newUser.save()
//ye bydaflut ek id bnaya bai jise hum _id khte hai or jisko hume as a tokensave krna hota hai jwt me 
const token=createToken(user._id)//yha pr upr jo user save krya usi ki id lenhge or toekn bnajyega is function se jo bnay upar ahia maine 
res.json({succes:true,token})


} catch(error){
console.log(error);
res.json({succes:false,message:error.message})

}




}

//ROUTE FOR ADMIN LOGIN
const adminLogin=async (req,res)=>{
  try{
    const {email,password}=req.body

    if(email===process.env.ADMIN_EMAIL&&password===process.env.ADMIN_PASSWORD){
      const token =jwt.sign(email+password,process.env.JWT_SECRET);
      res.json({sucess:true,token})

    } else{
      res.json({sucess:true,message:"INVALID CREDENTAILS"})

    }

  }catch(error){
    console.log(error);
res.json({succes:false,message:error.message})

  }



}

export{adminLogin,loginUser,registerUser};