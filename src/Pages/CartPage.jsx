
// import React, { useState } from 'react';
// import './CartPage.css';

// const CartPage = ({ cart, removeFromCart, increaseQty, decreaseQty, setCart }) => {
//   const [step, setStep] = useState(1);
//   const [customerInfo, setCustomerInfo] = useState({ name: '', address: '', phone: '' });
//   const [couponCode, setCouponCode] = useState('');
//   const [discount, setDiscount] = useState(0);
//   const [couponError, setCouponError] = useState('');
//   const [paymentMethod, setPaymentMethod] = useState("upi"); // ✅ Added

//   const subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
//   const deliveryFee = cart.length > 0 ? 49 : 0;
//   const grandTotal = Math.max(subtotal + deliveryFee - discount, 0);

//   const applyCoupon = () => {
//     const code = couponCode.trim().toUpperCase();

//     if (subtotal === 0) {
//       setCouponError("Add items to apply coupon");
//       return;
//     }

//     if (code === "PIZZA10") {
//       setDiscount(subtotal * 0.10);
//       setCouponError('');
//     } 
//     else if (code === "FLAT50") {
//       setDiscount(Math.min(50, subtotal));
//       setCouponError('');
//     } 
//     else if (code === "BIGSAVE") {
//       if (subtotal >= 500) {
//         setDiscount(100);
//         setCouponError('');
//       } else {
//         setDiscount(0);
//         setCouponError("Minimum order ₹500 required");
//       }
//     }
//     else {
//       setDiscount(0);
//       setCouponError("Invalid coupon code");
//     }
//   };

//   const goToPayment = (e) => {
//     e.preventDefault();
//     setStep(2);
//   };

//   const completeOrder = (e) => {
//     e.preventDefault();
//     setStep(3);
//   };

//   const handleBackToCart = () => {
//     setStep(1);
//     setCustomerInfo({ name: '', address: '', phone: '' });
//     setCouponCode('');
//     setDiscount(0);
//     setPaymentMethod("upi");
//   };

//   if (step === 3) {
//     return (
//       <div className="invoice-success-container">
//         <div className="success-header">
//           <h2>Payment Successful!</h2>
//           <p>Order ID: #DOM{Math.floor(Math.random() * 100000)}</p>
//         </div>
        
//         <div className="invoice-details-box">
//           <h3>Invoice Detail</h3>
//           <div className="invoice-info-row"><strong>Customer:</strong> {customerInfo.name}</div>
//           <div className="invoice-info-row"><strong>Address:</strong> {customerInfo.address}</div>
//           <hr />
//           {cart.map(item => (
//             <div key={item.id} className="invoice-item-row">
//               <span>{item.name} x {item.quantity}</span>
//               <span>₹{item.price * item.quantity}</span>
//             </div>
//           ))}
//           <hr />
//           {discount > 0 && (
//             <div className="invoice-item-row">
//               <span>Discount</span>
//               <span>- ₹{discount.toFixed(2)}</span>
//             </div>
//           )}
//           <div className="invoice-item-row total">
//             <strong>Grand Total Paid</strong>
//             <strong>₹{grandTotal.toFixed(2)}</strong>
//           </div>
//         </div>

//         <button className="confirm-order-btn" onClick={handleBackToCart}>
//           Back to Cart
//         </button>
//       </div>
//     );
//   }

//   return (
//     <div className="cart-page-container">
//       <div className="checkout-steps">
//         <div className={step === 1 ? "step-tab active" : "step-tab"}>1. Delivery</div>
//         <div className={step === 2 ? "step-tab active" : "step-tab"}>2. Payment</div>
//       </div>

//       <div className="cart-flex-layout">
        
//         {/* CART ITEMS */}
//         <div className="cart-items-section">
//           <h2 className="section-title">Order Summary</h2>
//           {cart.length === 0 ? (
//             <div className="empty-cart-msg">
//               <h3>Your cart is empty!</h3>
//               <button className="back-link" onClick={() => window.location.href='/menu'}>
//                 ← Go to Menu to add Pizzas
//               </button>
//             </div>
//           ) : (
//             cart.map((item) => (
//               <div key={item.id} className="cart-card">
//                 <img src={item.image} alt={item.name} className="cart-item-img" />
//                 <div className="cart-item-details">
//                   <h4>{item.name}</h4>
//                   <p className="price-tag">₹{item.price}</p>
//                 </div>
//                 <div className="cart-qty-toggle">
//                   <button onClick={() => decreaseQty(item.id)}>-</button>
//                   <span>{item.quantity}</span>
//                   <button onClick={() => increaseQty(item.id)}>+</button>
//                 </div>
//                 <button className="cart-delete-icon" onClick={() => removeFromCart(item.id)}>remove</button>
//               </div>
//             ))
//           )}
//         </div>

//         {/* CHECKOUT SECTION */}
//         <div className="cart-checkout-section">
//           <div className="invoice-container">
//             <h3>Bill Details</h3>

//             <div className="bill-row">
//               <span>Items Subtotal</span> 
//               <span>₹{subtotal.toFixed(2)}</span>
//             </div>

//             <div className="bill-row">
//               <span>Delivery Fee</span> 
//               <span>₹{deliveryFee}</span>
//             </div>

//             <div className="available-coupons">
//               <h4>Available Offers</h4>
//               <div className="coupon-card"> PIZZA10 - Get 10% OFF</div>
//               <div className="coupon-card"> FLAT50 - Get ₹50 OFF</div>
//               <div className="coupon-card">BIGSAVE - Get ₹100 OFF (Min ₹500)</div>
//             </div>

//             <div className="coupon-section">
//               <input 
//                 type="text" 
//                 placeholder="Enter Coupon Code"
//                 value={couponCode}
//                 onChange={(e) => setCouponCode(e.target.value)}
//               />
//               <button type="button" onClick={applyCoupon}>
//                 Apply
//               </button>
//               {couponError && <p className="coupon-error">{couponError}</p>}
//             </div>

//             {discount > 0 && (
//               <div className="bill-row discount-row">
//                 <span>Discount</span>
//                 <span>- ₹{discount.toFixed(2)}</span>
//               </div>
//             )}

//             <hr />

//             <div className="bill-row grand-total">
//               <span>Grand Total</span> 
//               <span>₹{grandTotal.toFixed(2)}</span>
//             </div>
//           </div>

//           {step === 1 ? (
//             <form className="checkout-form" onSubmit={goToPayment}>
//               <h3>Delivery Details</h3>
//               <input type="text" placeholder="Full Name" required 
//                 onChange={(e) => setCustomerInfo({...customerInfo, name: e.target.value})} />
//               <input type="text" placeholder="Flat / House No. / Street" required 
//                 onChange={(e) => setCustomerInfo({...customerInfo, address: e.target.value})} />
//               <input type="tel" placeholder="Mobile Number" required 
//                 onChange={(e) => setCustomerInfo({...customerInfo, phone: e.target.value})} />
//               <button className="confirm-order-btn" disabled={cart.length === 0}>
//                 Proceed to Payment
//               </button>
//             </form>
//           ) : (
//             <form className="checkout-form" onSubmit={completeOrder}>
//               <h3>Payment Options</h3>

//               <div className="payment-methods">
//                 <label>
//                   <input
//                     type="radio"
//                     name="payment"
//                     value="upi"
//                     checked={paymentMethod === "upi"}
//                     onChange={(e) => setPaymentMethod(e.target.value)}
//                   />
//                   UPI / Debit Card
//                 </label>

//                 <label style={{ marginLeft: "15px" }}>
//                   <input
//                     type="radio"
//                     name="payment"
//                     value="cod"
//                     checked={paymentMethod === "cod"}
//                     onChange={(e) => setPaymentMethod(e.target.value)}
//                   />
//                   Cash on Delivery
//                 </label>
//               </div>


//               {paymentMethod === "upi" && (
//               <div className="payment-box">
//                 <input
//                   type="text"
//                   placeholder="Debit Card Number"
//                   required
//                 />
//               </div>
//             )}


//               {paymentMethod === "cod" && (
//                 <p style={{ marginTop: "10px", color: "#555" }}>
//                   You will pay ₹{grandTotal.toFixed(2)} in cash at delivery.
//                 </p>
//               )}

//               <button type="button" className="back-link" onClick={() => setStep(1)}>
//                 ← Back to Delivery
//               </button>

//               <button
//                 className="confirm-order-btn"
//                 style={{ backgroundColor: '#28a745' }}
//               >
//                 {paymentMethod === "cod"
//                   ? `Place Order`
//                   : `Pay ₹${grandTotal.toFixed(2)}`}
//               </button>
//             </form>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default CartPage;




// import React, { useState, useEffect } from 'react';
// import './CartPage.css';

// const CartPage = ({ cart, setCart, removeFromCart, increaseQty, decreaseQty }) => {
//   const [step, setStep] = useState(1);
//   const [customerInfo, setCustomerInfo] = useState({ name: '', address: '', phone: '' });
//   const [couponCode, setCouponCode] = useState('');
//   const [discount, setDiscount] = useState(0);
//   const [couponError, setCouponError] = useState('');
//   const [paymentMethod, setPaymentMethod] = useState("upi");

//   // Ensure every item has a basePrice
//   useEffect(() => {
//     const updatedCart = cart.map(item => ({
//       ...item,
//       basePrice: item.basePrice || item.price,
//       size: item.size || 'Medium',
//       price: item.price
//     }));
//     setCart(updatedCart);
//   }, []);

//   // ✅ Handle size change and price update
//   const changeSize = (id, newSize) => {
//     const updatedCart = cart.map(item => {
//       if (item.id === id) {
//         let newPrice = item.basePrice;
//         if (newSize === 'Medium') newPrice = item.basePrice * 1.2;
//         if (newSize === 'Large') newPrice = item.basePrice * 1.5;
//         return { ...item, size: newSize, price: newPrice };
//       }
//       return item;
//     });
//     setCart(updatedCart); // ✅ Trigger re-render
//   };

//   const subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
//   const deliveryFee = cart.length > 0 ? 49 : 0;
//   const grandTotal = Math.max(subtotal + deliveryFee - discount, 0);

//   const applyCoupon = () => {
//     const code = couponCode.trim().toUpperCase();
//     if (subtotal === 0) return setCouponError("Add items to apply coupon");

//     if (code === "PIZZA10") setDiscount(subtotal * 0.10);
//     else if (code === "FLAT50") setDiscount(Math.min(50, subtotal));
//     else if (code === "BIGSAVE") {
//       if (subtotal >= 500) setDiscount(100);
//       else setCouponError("Minimum order ₹500 required");
//     } else setCouponError("Invalid coupon code");
//   };

//   const goToPayment = (e) => { e.preventDefault(); setStep(2); };
//   const completeOrder = (e) => { e.preventDefault(); setStep(3); };
//   const handleBackToCart = () => {
//     setStep(1);
//     setCustomerInfo({ name: '', address: '', phone: '' });
//     setCouponCode('');
//     setDiscount(0);
//     setPaymentMethod("upi");
//   };

//   if (step === 3) {
//     return (
//       <div className="invoice-success-container">
//         <div className="success-header">
//           <h2>Payment Successful!</h2>
//           <p>Order ID: #DOM{Math.floor(Math.random() * 100000)}</p>
//         </div>
//         <div className="invoice-details-box">
//           <h3>Invoice Detail</h3>
//           <div className="invoice-info-row"><strong>Customer:</strong> {customerInfo.name}</div>
//           <div className="invoice-info-row"><strong>Address:</strong> {customerInfo.address}</div>
//           <hr />
//           {cart.map(item => (
//             <div key={item.id} className="invoice-item-row">
//               <span>{item.name} ({item.size}) x {item.quantity}</span>
//               <span>₹{item.price * item.quantity}</span>
//             </div>
//           ))}
//           <hr />
//           {discount > 0 && (
//             <div className="invoice-item-row">
//               <span>Discount</span>
//               <span>- ₹{discount.toFixed(2)}</span>
//             </div>
//           )}
//           <div className="invoice-item-row total">
//             <strong>Grand Total Paid</strong>
//             <strong>₹{grandTotal.toFixed(2)}</strong>
//           </div>
//         </div>
//         <button className="confirm-order-btn" onClick={handleBackToCart}>
//           Back to Cart
//         </button>
//       </div>
//     );
//   }

//   return (
//     <div className="cart-page-container">
//       <div className="checkout-steps">
//         <div className={step === 1 ? "step-tab active" : "step-tab"}>1. Delivery</div>
//         <div className={step === 2 ? "step-tab active" : "step-tab"}>2. Payment</div>
//       </div>

//       <div className="cart-flex-layout">
//         <div className="cart-items-section">
//           <h2 className="section-title">Order Summary</h2>
//           {cart.length === 0 ? (
//             <div className="empty-cart-msg">
//               <h3>Your cart is empty!</h3>
//               <button className="back-link" onClick={() => window.location.href='/menu'}>
//                 ← Go to Menu to add Pizzas
//               </button>
//             </div>
//           ) : (
//             cart.map(item => (
//               <div key={item.id} className="cart-card">
//                 <img src={item.image} alt={item.name} className="cart-item-img" />
//                 <div className="cart-item-details">
//                   <h4>{item.name}</h4>
//                   <p className="price-tag">₹{item.price}</p>

//                   {/* ✅ Radio buttons for size */}
//                   <div className="size-options">
//                     {['Small', 'Medium', 'Large'].map(size => (
//                       <label key={size}>
//                         <input
//                           type="radio"
//                           name={`size-${item.id}`}
//                           value={size}
//                           checked={item.size === size}
//                           onChange={() => changeSize(item.id, size)}
//                         /> {size}
//                       </label>
//                     ))}
//                   </div>
//                 </div>

//                 <div className="cart-qty-toggle">
//                   <button onClick={() => decreaseQty(item.id)}>-</button>
//                   <span>{item.quantity}</span>
//                   <button onClick={() => increaseQty(item.id)}>+</button>
//                 </div>
//                 <button className="cart-delete-icon" onClick={() => removeFromCart(item.id)}>remove</button>
//               </div>
//             ))
//           )}
//         </div>

//         <div className="cart-checkout-section">
//           <div className="invoice-container">
//             <h3>Bill Details</h3>
//             <div className="bill-row">
//               <span>Items Subtotal</span>
//               <span>₹{subtotal.toFixed(2)}</span>
//             </div>
//             <div className="bill-row">
//               <span>Delivery Fee</span>
//               <span>₹{deliveryFee}</span>
//             </div>

//             <div className="available-coupons">
//               <h4>Available Offers</h4>
//               <div className="coupon-card"> PIZZA10 - Get 10% OFF</div>
//               <div className="coupon-card"> FLAT50 - Get ₹50 OFF</div>
//               <div className="coupon-card">BIGSAVE - Get ₹100 OFF (Min ₹500)</div>
//             </div>

//             <div className="coupon-section">
//               <input
//                 type="text"
//                 placeholder="Enter Coupon Code"
//                 value={couponCode}
//                 onChange={(e) => setCouponCode(e.target.value)}
//               />
//               <button type="button" onClick={applyCoupon}>
//                 Apply
//               </button>
//               {couponError && <p className="coupon-error">{couponError}</p>}
//             </div>

//             {discount > 0 && (
//               <div className="bill-row discount-row">
//                 <span>Discount</span>
//                 <span>- ₹{discount.toFixed(2)}</span>
//               </div>
//             )}

//             <hr />
//             <div className="bill-row grand-total">
//               <span>Grand Total</span>
//               <span>₹{grandTotal.toFixed(2)}</span>
//             </div>
//           </div>

//           {step === 1 ? (
//             <form className="checkout-form" onSubmit={goToPayment}>
//               <h3>Delivery Details</h3>
//               <input type="text" placeholder="Full Name" required
//                 onChange={(e) => setCustomerInfo({ ...customerInfo, name: e.target.value })} />
//               <input type="text" placeholder="Flat / House No. / Street" required
//                 onChange={(e) => setCustomerInfo({ ...customerInfo, address: e.target.value })} />
//               <input type="tel" placeholder="Mobile Number" required
//                 onChange={(e) => setCustomerInfo({ ...customerInfo, phone: e.target.value })} />
//               <button className="confirm-order-btn" disabled={cart.length === 0}>
//                 Proceed to Payment
//               </button>
//             </form>
//           ) : (
//             <form className="checkout-form" onSubmit={completeOrder}>
//               <h3>Payment Options</h3>

//               <div className="payment-methods">
//                 <label>
//                   <input
//                     type="radio"
//                     name="payment"
//                     value="upi"
//                     checked={paymentMethod === "upi"}
//                     onChange={(e) => setPaymentMethod(e.target.value)}
//                   />
//                   UPI / Debit Card
//                 </label>

//                 <label style={{ marginLeft: "15px" }}>
//                   <input
//                     type="radio"
//                     name="payment"
//                     value="cod"
//                     checked={paymentMethod === "cod"}
//                     onChange={(e) => setPaymentMethod(e.target.value)}
//                   />
//                   Cash on Delivery
//                 </label>
//               </div>

//               {paymentMethod === "upi" && (
//                 <div className="payment-box">
//                   <input
//                     type="text"
//                     placeholder="Debit Card Number"
//                     required
//                   />
//                 </div>
//               )}

//               {paymentMethod === "cod" && (
//                 <p style={{ marginTop: "10px", color: "#555" }}>
//                   You will pay ₹{grandTotal.toFixed(2)} in cash at delivery.
//                 </p>
//               )}

//               <button type="button" className="back-link" onClick={() => setStep(1)}>
//                 ← Back to Delivery
//               </button>

//               <button
//                 className="confirm-order-btn"
//                 style={{ backgroundColor: '#28a745' }}
//               >
//                 {paymentMethod === "cod"
//                   ? `Place Order`
//                   : `Pay ₹${grandTotal.toFixed(2)}`}
//               </button>
//             </form>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default CartPage;





import React, { useState, useEffect } from 'react';
import './CartPage.css';

const CartPage = ({ cart, setCart, removeFromCart, increaseQty, decreaseQty }) => {
  const [step, setStep] = useState(1);
  const [customerInfo, setCustomerInfo] = useState({ name: '', address: '', phone: '' });
  const [couponCode, setCouponCode] = useState('');
  const [discount, setDiscount] = useState(0);
  const [couponError, setCouponError] = useState('');
  const [paymentMethod, setPaymentMethod] = useState("upi");

  // Ensure every item has a basePrice and size
  useEffect(() => {
    const updatedCart = cart.map(item => ({
      ...item,
      basePrice: item.basePrice || item.price,
      size: item.size || 'Medium',
      price: item.price
    }));
    setCart(updatedCart);
  }, []);

  // Handle size change and update price
  const changeSize = (id, newSize) => {
    const updatedCart = cart.map(item => {
      if (item.id === id) {
        let newPrice = item.basePrice;
        if (newSize === 'Medium') newPrice = item.basePrice * 1.2;
        if (newSize === 'Large') newPrice = item.basePrice * 1.5;
        return { ...item, size: newSize, price: newPrice };
      }
      return item;
    });
    setCart(updatedCart); // Trigger re-render
  };

  const subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const deliveryFee = cart.length > 0 ? 49 : 0;
  const grandTotal = Math.max(subtotal + deliveryFee - discount, 0);

  const applyCoupon = () => {
    const code = couponCode.trim().toUpperCase();
    if (subtotal === 0) return setCouponError("Add items to apply coupon");

    if (code === "PIZZA10") setDiscount(subtotal * 0.10);
    else if (code === "FLAT50") setDiscount(Math.min(50, subtotal));
    else if (code === "BIGSAVE") {
      if (subtotal >= 500) setDiscount(100);
      else setCouponError("Minimum order ₹500 required");
    } else setCouponError("Invalid coupon code");
  };

  const goToPayment = (e) => { e.preventDefault(); setStep(2); };
  const completeOrder = (e) => { e.preventDefault(); setStep(3); };
  const handleBackToCart = () => {
    setStep(1);
    setCustomerInfo({ name: '', address: '', phone: '' });
    setCouponCode('');
    setDiscount(0);
    setPaymentMethod("upi");
  };

  // Step 3: Invoice
  if (step === 3) {
    return (
      <div className="invoice-success-container">
        <div className="success-header">
          <h2>Payment Successful!</h2>
          <p>Order ID: #DOM{Math.floor(Math.random() * 100000)}</p>
        </div>
        <div className="invoice-details-box">
          <h3>Invoice Detail</h3>
          <div className="invoice-info-row"><strong>Customer:</strong> {customerInfo.name}</div>
          <div className="invoice-info-row"><strong>Address:</strong> {customerInfo.address}</div>
          <hr />
          {cart.map(item => (
            <div key={item.id} className="invoice-item-row">
              <span>{item.name} ({item.size}) x {item.quantity}</span>
              <span>₹{item.price * item.quantity}</span>
            </div>
          ))}
          <hr />
          {discount > 0 && (
            <div className="invoice-item-row">
              <span>Discount</span>
              <span>- ₹{discount.toFixed(2)}</span>
            </div>
          )}
          <div className="invoice-item-row total">
            <strong>Grand Total Paid</strong>
            <strong>₹{grandTotal.toFixed(2)}</strong>
          </div>
        </div>
        <button className="confirm-order-btn" onClick={handleBackToCart}>
          Back to Cart
        </button>
      </div>
    );
  }

  // Main Cart & Checkout rendering
  return (
    <div className="cart-page-container">
      <div className="checkout-steps">
        <div className={step === 1 ? "step-tab active" : "step-tab"}>1. Delivery</div>
        <div className={step === 2 ? "step-tab active" : "step-tab"}>2. Payment</div>
      </div>

      <div className="cart-flex-layout">
        <div className="cart-items-section">
          <h2 className="section-title">Order Summary</h2>
          {cart.length === 0 ? (
            <div className="empty-cart-msg">
              <h3>Your cart is empty!</h3>
              <button className="back-link" onClick={() => window.location.href='/menu'}>
                ← Go to Menu to add Pizzas
              </button>
            </div>
          ) : (
            cart.map(item => (
              <div key={item.id} className="cart-card">
                <img src={item.image} alt={item.name} className="cart-item-img" />
                <div className="cart-item-details">
                  <h4>{item.name}</h4>
                  <p className="price-tag">₹{item.price}</p>
                  {/* Radio buttons for size */}
                  <div className="size-options">
                    {['Small', 'Medium', 'Large'].map(size => (
                      <label key={size}>
                        <input
                          type="radio"
                          name={`size-${item.id}`}
                          value={size}
                          checked={item.size === size}
                          onChange={() => changeSize(item.id, size)}
                        /> {size}
                      </label>
                    ))}
                  </div>
                </div>

                <div className="cart-qty-toggle">
                  <button onClick={() => decreaseQty(item.id)}>-</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => increaseQty(item.id)}>+</button>
                </div>
                <button className="cart-delete-icon" onClick={() => removeFromCart(item.id)}>remove</button>
              </div>
            ))
          )}
        </div>

        <div className="cart-checkout-section">
          <div className="invoice-container">
            <h3>Bill Details</h3>
            <div className="bill-row">
              <span>Items Subtotal</span>
              <span>₹{subtotal.toFixed(2)}</span>
            </div>
            <div className="bill-row">
              <span>Delivery Fee</span>
              <span>₹{deliveryFee}</span>
            </div>

            <div className="available-coupons">
              <h4>Available Offers</h4>
              <div className="coupon-card"> PIZZA10 - Get 10% OFF</div>
              <div className="coupon-card"> FLAT50 - Get ₹50 OFF</div>
              <div className="coupon-card">BIGSAVE - Get ₹100 OFF (Min ₹500)</div>
            </div>

            <div className="coupon-section">
              <input
                type="text"
                placeholder="Enter Coupon Code"
                value={couponCode}
                onChange={(e) => setCouponCode(e.target.value)}
              />
              <button type="button" onClick={applyCoupon}>
                Apply
              </button>
              {couponError && <p className="coupon-error">{couponError}</p>}
            </div>

            {discount > 0 && (
              <div className="bill-row discount-row">
                <span>Discount</span>
                <span>- ₹{discount.toFixed(2)}</span>
              </div>
            )}

            <hr />
            <div className="bill-row grand-total">
              <span>Grand Total</span>
              <span>₹{grandTotal.toFixed(2)}</span>
            </div>
          </div>

          {step === 1 ? (
            <form className="checkout-form" onSubmit={goToPayment}>
              <h3>Delivery Details</h3>
              <input type="text" placeholder="Full Name" required
                onChange={(e) => setCustomerInfo({ ...customerInfo, name: e.target.value })} />
              <input type="text" placeholder="Flat / House No. / Street" required
                onChange={(e) => setCustomerInfo({ ...customerInfo, address: e.target.value })} />
              <input type="tel" placeholder="Mobile Number" required
                onChange={(e) => setCustomerInfo({ ...customerInfo, phone: e.target.value })} />

              <button className="confirm-order-btn" disabled={cart.length === 0}>
                Proceed to Payment
              </button>

              {/* ✅ New Invoice Button below delivery form */}
              <button
                type="button"
                className="confirm-order-btn"
                style={{ marginTop: "10px", backgroundColor: "#007bff" }}
                onClick={() => setStep(3)}
              >
                View Invoice Details
              </button>
            </form>
          ) : (
            <form className="checkout-form" onSubmit={completeOrder}>
              <h3>Payment Options</h3>

              <div className="payment-methods">
                <label>
                  <input
                    type="radio"
                    name="payment"
                    value="upi"
                    checked={paymentMethod === "upi"}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                  />
                  UPI / Debit Card
                </label>

                <label style={{ marginLeft: "15px" }}>
                  <input
                    type="radio"
                    name="payment"
                    value="cod"
                    checked={paymentMethod === "cod"}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                  />
                  Cash on Delivery
                </label>
              </div>

              {paymentMethod === "upi" && (
                <div className="payment-box">
                  <input
                    type="text"
                    placeholder="Debit Card Number"
                    required
                  />
                </div>
              )}

              {paymentMethod === "cod" && (
                <p style={{ marginTop: "10px", color: "#555" }}>
                  You will pay ₹{grandTotal.toFixed(2)} in cash at delivery.
                </p>
              )}

              <button type="button" className="back-link" onClick={() => setStep(1)}>
                ← Back to Delivery
              </button>

              <button
                type="submit"
                className="confirm-order-btn"
                style={{ backgroundColor: '#28a745' }}
              >
                {paymentMethod === "cod"
                  ? `Place Order`
                  : `Pay ₹${grandTotal.toFixed(2)}`}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default CartPage;
