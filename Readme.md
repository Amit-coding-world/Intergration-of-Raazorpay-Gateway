# 💳 Razorpay Integration Project

A modern, full-stack payment integration system built with **React**, **Node.js**, **Express**, and **Razorpay**. This project demonstrates a seamless checkout experience from product selection to payment verification.

---

## 🚀 Features

- **🛍️ Product Showcase**: Sleek product cards with dynamic pricing.
- **⚡ Seamless Checkout**: Quick integration with Razorpay's standard checkout popup.
- **🛡️ Secure Verification**: Backend signature verification using HMAC SHA256 to ensure payment integrity.
- **✅ Success Navigation**: Dedicated success page with transaction reference tracking.
- **📱 Responsive Design**: Fully responsive UI that works across all devices.
- **🔗 Full-Stack Connection**: The frontend and backend run on a **single port** for simplified deployment.

---

## 🔗 Full-Stack Connection

This project is configured to run as a single-port application. Here's how the connection works:

1.  **Unified Port**: Both the React frontend and Node.js backend are served from the same port (default `8000`).
2.  **Statics Serving**: The Express backend is configured to serve the production-built React assets from the `frontend/dist` directory.
3.  **SPA Routing**: A catch-all route on the backend ensures that client-side navigations (e.g., refreshing on the `/paymentSuccess` page) are correctly handled by the frontend Router.
4.  **API Proxy**: During development, Vite's proxy configuration allows the frontend to communicate with the backend without CORS issues.

---

## 🛠️ Tech Stack

**Frontend:**
- [React.js](https://reactjs.org/) (Vite)
- [React Router](https://reactrouter.com/) (Client-side routing)
- [Axios](https://axios-http.com/) (API calls)
- Vanilla CSS (Custom styling)

**Backend:**
- [Node.js](https://nodejs.org/) & [Express.js](https://expressjs.com/)
- [Razorpay SDK](https://razorpay.com/docs/payments/server-integration/nodejs/getting-started/)
- [Dotenv](https://www.npmjs.com/package/dotenv) (Environment management)

---

## 📋 Prerequisites

Before running this project, ensure you have:
- [Node.js](https://nodejs.org/) (v16+ recommended)
- A [Razorpay](https://razorpay.com/) account to get your API Keys.

---

## ⚙️ Setup Instructions

### 1. Clone the repository
```bash
git clone <repository-url>
cd Learning_Razorpay
```

### 2. Install Dependencies
```bash
# Install root (backend) dependencies
npm install

# Install frontend dependencies
cd frontend
npm install
cd ..
```

### 3. Environment Configuration
Create a file named `config.env` inside `backend/config/` and add the following:
```env
PORT=8000
RAZORPAY_API_KEY=your_key_id
RAZORPAY_API_SECRET=your_key_secret
```

### 4. Build and Run
```bash
# Build the frontend
npm run build

# Start the development server
npm run dev
```

---

## 🏠 Project Structure

```text
├── backend/
│   ├── config/          # Configuration (env files)
│   ├── controllers/     # Business logic
│   ├── routes/          # API endpoints
│   ├── app.js           # Express configuration
│   └── server.js        # Entry point
├── frontend/
│   ├── src/
│   │   ├── components/  # React components
│   │   └── App.jsx      # Main application logic
│   └── dist/            # Production build
└── README.md
```

---

## 🛡️ Security Note
The project uses **Signature Verification** on the backend to prevent tampering. Never share your `RAZORPAY_API_SECRET` publicly.

---

---

## 💻 Key Code Snippets

### 🏢 Backend: Catch-all for Frontend
```javascript
// backend/app.js
app.use(express.static(path.join(__dirname, "../frontend/dist")));

app.get("/*path", (req, res) => {
  res.sendFile(path.resolve(__dirname, "../frontend/dist/index.html"));
});
```

### 🛡️ Backend: Signature Verification
```javascript
// backend/controllers/productController.js
const { razorpay_payment_id, razorpay_order_id, razorpay_signature } = req.body;
const body = razorpay_order_id + "|" + razorpay_payment_id;

const expectedSignature = crypto.createHmac('sha256', process.env.RAZORPAY_API_SECRET)
  .update(body.toString())
  .digest('hex');

const isAuthentic = expectedSignature === razorpay_signature;
if (isAuthentic) {
  return res.redirect(`/paymentSuccess?reference=${razorpay_payment_id}`);
}
```

### ⚛️ Frontend: Checkout Handler
```javascript
// frontend/src/components/Products.jsx
const checkoutHandler = async (amount) => {
    const { data: { key } } = await axios.get("/api/v1/getKey");
    const { data: { order } } = await axios.post("/api/v1/payment/process", { amount });

    const options = {
        key: key,
        amount: order.amount,
        currency: "INR",
        order_id: order.id,
        callback_url: "/api/v1/paymentVerification",
        prefill: { name: "Kumar", email: "kumar@example.com", contact: "9999999999" },
    };

    const rzp = new window.Razorpay(options);
    rzp.open();
};
```

---

## 💳 Razorpay Gateway Setup

To integrate Razorpay into your application, follow these steps:

### 1. Initialize Razorpay Instance
On the server side, you need to create an instance of Razorpay using your `key_id` and `key_secret`.

```javascript
// backend/server.js
import Razorpay from 'razorpay';

export const instance = new Razorpay({
  key_id: process.env.RAZORPAY_API_KEY,
  key_secret: process.env.RAZORPAY_API_SECRET,
});
```

### 2. Create an Order
Before initiating a payment on the frontend, you must create an order on the backend to get an `order_id`.

```javascript
// backend/controllers/productController.js
export const checkout = async (req, res) => {
  const options = {
    amount: Number(req.body.amount * 100), // amount in the smallest currency unit (paise)
    currency: "INR",
  };
  const order = await instance.orders.create(options);
  res.status(200).json({ success: true, order });
};
```

### 3. Open Checkout Popup
Use the `order_id` from the backend to open the Razorpay checkout modal on the frontend.

```javascript
// frontend/src/components/Products.jsx
const rzp = new window.Razorpay(options);
rzp.open();
```

---

*Developed as part of an Internship Project to master Payment Gateway Integration.*
