import orderModel from '../models/orderModel.js'
import userModel from '../models/userModel.js';
import Stripe from 'stripe'
//import razorpay from 'razorpay'

//global variables
const currency = 'inr'
const deliveryCharge = 10

//gateway initialize
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY)

{/*const razorpayInstance = new razorpay({
  key_id: process.env.RAZORPAY_kEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET
}) */}

//placing order using COD Method 

const placeOrder = async (req, res) => {
  try {
    //pehle data save kro frotnend se lekr 
    const { userId, items, amount, address } = req.body;
    //data ko varible em save krk e data packt bna order ka 

    const orderData = {
      userId,
      items,
      address,
      amount,
      paymentMethod: "COD",
      payment: false,
      date: Date.now()
    }

    //nya ordee bnado 
    const newOrder = new orderModel(orderData)
    //save krdo us data ko db me 

    await newOrder.save()

    //purana data jo cart me  th ajo ab ordr bnchka use cart me se htado dhndkr 
    await userModel.findByIdAndUpdate(userId, { cartData: {} })


    res.json({ success: true, message: "Order Placed" })
  } catch (error) {
    console.log(error)
    res.json({ success: false, message: error.message })


  }

}

//placing orders using stripe method 
const placeOrderStripe = async (req, res) => {

  try {
    const { userId, items, amount, address } = req.body
    const origin = req.headers.origin || req.body.origin;//frontend se data srhs hsi

    const orderData = {//ye db me save hone  ke liye object bns rh hsi 
      userId,
      items,
      address,
      amount,
      paymentMethod: "Stripe",
      payment: false,
      date: Date.now()
    }
    //uapr nbnaya gyabdata db me bnaega phir ssve hoga 
    const newOrder = new orderModel(orderData)
    await newOrder.save()

    //ab s tripe ko products send krne padete hai 

    const line_items = items.map((item) => ({
      price_data: {
        currency: currency,
        product_data: {
          name: item.name
        },
        unit_amount: item.price * 100//sara amount paise me hona chsiye 
      },
      quantity: item.quantity//quantityb add kro 
    }))

    line_items.push({
      price_data: {
        currency: currency,
        product_data: {
          name: 'Delivery Charges'
        },
        unit_amount: deliveryCharge * 100//yhan par usi product me delivery charges bh add honge 
      },
      quantity: 1
    })

    const session = await stripe.checkout.sessions.create({//yha par origin se dta ayeg jo frontend se aya tha or (yha par ye session bnakr user ke pas jayeg usi ko lekr user payment me final kr payeg a)
      success_url: `${origin}/verify?success=true&orderId=${newOrder._id}`,//is apr tab ayega jab payemnt succes hoga 
      cancel_url: `${origin}/verify?success=false&orderId=${newOrder._id}`,//is apr tab jab paymeny false
      line_items,
      mode: 'payment',


    })

    res.json({ success: true, session_url: session.url })

  } catch (error) {
    console.log(error)
    res.json({ success: false, message: error.message })


  }

}

//verify razorpay
{/* const verifyRazorpay=async (req,res)=>{
  try{
const {userId,razorpay_order_id}=req.body
const orderInfo=await razorpayInstance.orders.fetch(razorpay_order_id)
if (orderInfo.status==='paid'){
  await orderModel.findByIdAndUpdate(orderInfo.receipt,{payment:true});
  await userModel.findByIdAndUpdate(userId,{cartData:{}})
  res.json({success:false,message:'Payment Failed'});
}

  }catch(error){
console.log(error)
    res.json({ success: false, message: error.message })

  }
}
*/} 

//ab ek or conytroller bnayege taki verify kr ske stripe ke payment ko 
const verifyStripe = async (req, res) => {
  const { orderId, success, userId } = req.body
  try {
    if (success === 'true') {
      await orderModel.findByIdAndUpdate(orderId, { payment: true });
      await userModel.findByIdAndUpdate(userId, { cartData: {} });

    } else {
      await orderModel.findByIdAndUpdate(orderId)
      res.json({ success: false })
    }
  } catch (error) {
    console.log(error)
    res.json({ success: false, message: error.message })

  }
}


//placing order using razor pay  method
{/* const placeOrderRazorpay = async (req, res) => {

  try {


    const { userId, items, amount, address } = req.body

    const orderData = {//ye db me save hone  ke liye object bns rh hsi 
      userId,
      items,
      address,
      amount,
      paymentMethod: "Razorpay",
      payment: false,
      date: Date.now()
    }

    const newOrder = new orderModel(orderData)
    await newOrder.save()

    const options = {
      amount: amount * 100,
      currency: currency.toUpperCase(),
      receipt: newOrder._id.toString()
    }

    const order = await razorpayInstance.orders.create(options)

    res.json({
      success: true,
      order
    })



  } catch (error) {
    console.log(error)
    res.json({ success: false, message: error.message })

  }

}*/}

//All O rders data for admin panel 
const allOrders = async (req, res) => {
  //ye tab show hoga jab order panel kholega admin tab 
  try {
    const orders = await orderModel.find({})
    res.json({ success: true, orders })

  } catch (error) {
    console.log(error)
    res.json({ success: false, message: error.message })

  }

}

//User order data for frontend 
const userOrders = async (req, res) => {
  try {
    const { userId } = req.body
    console.log("userId received:", userId)  // YE ADD KARO

    const orders = await orderModel.find({ userId })
    console.log("orders found:", orders)      // YE ADD KARO

    res.json({ success: true, orders })
  } catch (error) {
    console.log(error)
    res.json({ success: false, message: error.message })
  }
}

//update order status  from admin pannel 
const updateStatus = async (req, res) => {
  try {
    const { orderId, status } = req.body
    console.log("updateStatus hit!", orderId, status)

    await orderModel.findByIdAndUpdate(orderId, { status })

    res.json({ success: true, message: 'Status Updated' })

  } catch (error) {
    console.log(error)
    res.json({ success: false, message: error.message })

  }

}









export { placeOrder, placeOrderStripe,  allOrders, userOrders, updateStatus, verifyStripe }