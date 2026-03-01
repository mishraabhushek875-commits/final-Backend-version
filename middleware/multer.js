import multer from "multer";

const storage=multer.diskStorage({
  filename:function(req,file,callback){
    callback(null,file.originalname)// file ka original naam rakhta hai
  }
})
//Ye batata hai ki uploaded file disk pe kaise save ho — yahan file ka naam uska original naam rakha jayega (jaise shirt.jpg, product.png).

const upload=multer({storage})
//Multer ko configure karta hai ki files upar wali storage setting ke saath handle kare.

export default upload;