import express from 'express'
import {addProduct,listProduct,removeProduct,singleProduct} from '../controllers/productController.js'
import upload from '../middleware/multer.js'
import adminAuth from '../middleware/adminAuth.js'

const productRouter=express.Router();

productRouter.post('/add',adminAuth,upload.fields([{name:'image1',maxCount:1},{name:'image2',maxCount:1},{name:'image3',maxCount:1},{name:'image4',maxCount:1}]),addProduct);// upload.fields() Ek saath multiple fields se multiple images upload karne ki permission de raha hai.

//upload.single('image')        // sirf 1 field, 1 image
//upload.array('images', 4)     // 1 field, multiple images
//upload.fields([...])          // MULTIPLE fields, har field ki apni image ✅


productRouter.post('/remove',adminAuth,removeProduct);

productRouter.post('/single',singleProduct);

productRouter.get('/list',listProduct);

export default productRouter
