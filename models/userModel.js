import mongoose from "mongoose";

const userSchema= new mongoose.Schema({
  name:{},
  email:{},
  password:{},
  cartData:{},

},{minimize:false})

const userModel=mongoose.models.user || mongoose.model('user',userSchema);

export default userModel