import userModel from "../models/userModel.js"

//ADD PRODUCTS TO CARTS 
const addToCart=async(req,res)=>{
  try{
    const {userId,itemId,size}=req.body
    const userData=await userModel.findById(userId)//is line se  data se use ko fin kr rhe hai 
    let cartData=await userData.cartData || {};//islien s usrnke data ko save kr rhe hai variable me 
//agar phle se item select kr rkha hai  
    if(cartData[itemId]){
      if(cartData[itemId][size]){//item elected hai  size bhi selceted  to ye bas increase krdo 
cartData[itemId][size]+=1
      }else{
        cartData[itemId][size]=1 //agr size diffrent ha ya seelceted ni hai to usko 1 krdo 
      }
    } else {
      cartData[itemId]={}//ktai kuch selceted ni ha to usko slected krdo or arrraym m daldo 
      cartData[itemId][size]=1
    }

    await userModel.findByIdAndUpdate(userId,{cartData})//db me updatw krdo

    res.json({success:true,message:"Added To cart"})

  }catch(error){
    console.log(error)
    res.json({success:false})

  }

}

//update user cart 
const updateCart=async (req,res)=>{
  try{
    const {userId,itemId,size,quantity}=req.body
      
    const userData=await userModel.findById(userId)
    let cartData =await userData.cartData;

    cartData[itemId][size]=quantity

    await userModel.findByIdAndUpdate(userId,{cartData})
res.json({success:true,message:"Cart Updated"})
    
  } catch(error){

    console.log(error)
    res.json({success:false,message:error.message})  

  }

}


//get user cart data 
const getUserCart=async(req,res)=>{

  try{
    const {userId}=req.body

    const userData=await userModel.findById(userId)
    let cartData= userData.cartData||{};
    res.json({success:true,cartData})


  }catch(error){

    console.log(error)

    res.json({
      success:false,
      message:error.message
    })

  }
}

export{addToCart,updateCart,getUserCart}