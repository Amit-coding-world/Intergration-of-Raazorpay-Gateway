import React from 'react'
import '../../styles/Products.css'
import axios from 'axios'

function Product({products}) {
    const checkoutHandler = async (amount) => {
        const {data: keyData} = await axios.get("/api/v1/getKey")
        const {key} = keyData
        const {data: orderData} = await axios.post("/api/v1/payment/process", {amount})
        const {order} = orderData;

        const options = {
            key: key, // Replace with your Razorpay key_id
            amount: amount * 100, // Amount is in currency subunits.
            currency: 'INR',
            name: 'Learning Razorpay',
            description: 'Razorpay Intergration',
            order_id: order.id,
            callback_url: '/api/v1/paymentVerification',
            prefill: {
                name: 'Kumar',
                email: 'kumar@example.com',
                contact: '9999999999'
            },
            theme: {
                color: '#F37254'
            }
        };

        const rzp = new window.Razorpay(options);
        rzp.open();
    }
    return (
        <div className='products-container'>
            {
            products.map((item) => (
                <div className="product-card"
                    key={
                        item.id
                }>
                    <img src={
                            item.image
                        }
                        alt={
                            item.title
                        }
                        className='product-image'/>
                    <h3 className="product-title">
                        {
                        item.title
                    }</h3>
                    <p className="product-price">Price :₹
                        <strong>{
                            item.price
                        }</strong>
                    </p>
                    <button onClick={
                            () => checkoutHandler(item.price)
                        }
                        className="pay-button">Pay ₹ {
                        item.price
                    }</button>
                </div>
            ))
        } </div>
    )
}

export default Product
