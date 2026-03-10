import {v2 as cloudinary} from "cloudinary"
import productModel from '../models/productModel.js'


//function for add produvts 
const addProduct=async (req,res)=>{
  try{
    const {name,description,price,category,subCategory,sizes,bestseller}=req.body
    const image1 = req.files.image1&&req.files.image1[0]
    const image2 = req.files.image2&&req.files.image2[0]
    const image3 = req.files.image3&&req.files.image3[0]
    const image4 = req.files.image4&&req.files.image4[0]

    const images=[image1,image2,image3,image4].filter((item)=>item!==undefined)// ye un fieds ko hatan hai jo undedfimned ho yan diye ho 


    let imagesUrl=await Promise.all(
      images.map(async(item)=>{
        let result=await cloudinary.uploader.upload(item.path,{resource_type:'image'});

        return result.secure_url
      })//ye wala function humne banaya taki hum jo image le rhe  hai uske url ko isme save kr sake jo upar sw arha hai 
    )

    console.log(name,description,price,category,subCategory,sizes,bestseller)

    console.log(imagesUrl)//yha par ab hume jo image milegi vo image cloudinary par save hogi or uska url hume mileg bas as a dta jiso clikckrne pqr o image hume milegi 

const productData={//is pure data ka formay model se match hona chaiye tabhi sav ke krpaoge isko db me 
  name,
  description,
  category,
  price:Number(price),
  subCategory,
  bestseller:bestseller==="true"?true:false,// ye hume booleen me hi chaiye
  sizes:JSON.parse(sizes),//isme hume size string me chaiye isliye ye lgaya 
  image:imagesUrl,
  date:Date.now()
}


console.log(productData);

//ab hum is data se product model ke hisab se hi mogdbd me save krayge 

const product=new productModel(productData)

await product.save()



    res.json({success:true,message:"product added"})

  } catch (error) {
console.log(error)
res.json({success:false,message:error.message})
  }


}





//function for list of product 
const listProduct=async (req,res)=>{
  try{

    const products=await productModel.find({});
    res.json({success:true,products})

  }catch(error){
console.log(error)
res.json({success:false,message:error.message})
  }

}



//function for the removing the products 
const removeProduct=async (req,res)=>{
  try{
    await productModel.findByIdAndDelete(req.body.id)
    res.json({success:true,message:"Product Removed"})

  }catch(error){
    console.log(error)
res.json({success:false,message:error.message})

  }

}




//function  for the signl product details 
const singleProduct=async (req,res)=>{
  //phle issm id ko lao save kro 
  try{
const {productId}=req.body
  const product=await productModel.findById(productId)
  res.json({success:true,product}) 
  } catch(error){
    console.log(error)
    res.json({success:false,message:error.message})
  }
  


}




export {addProduct,listProduct,removeProduct,singleProduct}