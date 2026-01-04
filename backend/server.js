import app from "./app.js";
import dotenv from 'dotenv';
import Razorpay from 'razorpay';

dotenv.config({path:"backend/config/config.env"});

const PORT = process.env.PORT || 8000;

export const instance = new Razorpay({ 
  key_id: process.env.RAZORPAY_API_KEY,
  key_secret: process.env.RAZORPAY_API_SECRET,
});





app.listen(PORT, () => {
    console.log(`Server is running on port http://localhost:${PORT}`);
});
