
import jwt from 'jsonwebtoken'

const authUser=async (req,res,next)=>{ 
  
  const {token}=req.headers;
  console.log("TOKEN RECEIVED:", token)
  if(!token){
    return res.json({success:false,message:'Not Authorized'})
  } 

  try{
    const token_decode=jwt.verify(token,process.env.JWT_SECRET)
     console.log("TOKEN DECODED:", token_decode)
    req.body.userId=token_decode.id
    next()




} catch(error){
  console.log(error.message)
  res.json({success:false,message:error.message})

     }
}
export default authUser; 