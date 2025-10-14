import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import ItemList from './ItemList';
import { clearCart } from '../utils/cartSlice';
import react from 'react';

const Cart = () => {
    const cartItems= useSelector((store) => store.cart.items);
    const dispatch = useDispatch();
    const [appliedCoupon, setAppliedCoupon]= useState(null);
    const [couponInput, setCouponInput]= useState("");


    const subtotal=cartItems.reduce(
        (acc,item) => acc + item.itemPrice * item.quantity,
        0);
        {/*initial value of accumulator is 0 */}


    const deliveryFee= cartItems.length> 0 ? 33 : 0;
    const handlingFee= cartItems.length> 0 ? 17 : 0;

    let discount=0;

    switch(appliedCoupon) {
        case "FLAT100" :
            discount=100;
            break;
        case "15%OFF":
            if(subtotal>=299) discount= subtotal*0.15;
            break;
        case "MEALDEAL":
            if(subtotal>=499) discount=200;
            break;
        case "CELEBRATIONS":
            if (subtotal>=699) discount=250;
            break;
        case "DELICIOUS":
            if(subtotal>=249) discount=80;
            break;
        default:
            discount=0;
    }


    const total= subtotal + deliveryFee+ handlingFee - discount;

    //handling manual coupon entry
    const handleCouponApply= () => {
        const code= couponInput.trim().toUpperCase();

        {/* if(
            (code==="MEALDEAL" && subtotal>=499) ||
            (code==="CELEBRATIONS" && subtotal>=699) ||
            (code==="DELICIOUS" && subtotal>=249)
        ) {
            setAppliedCoupon(code);
            alert(`Coupon ${code} applied successfully! 🎉`);
        } else if(["MEALDEAL", "CELEBRATIONS", "DELICIOUS"].includes(code)) {
            alert("Order value too low for this coupon!");
        } else {
            alert("Invalid coupon code ❌");
        }
        */}

        if (["MEALDEAL", "CELEBRATIONS", "DELICIOUS"].includes(code)) {
            let minSubtotal=0;

            if (code === "MEALDEAL") minSubtotal = 499;
            else if (code === "CELEBRATIONS") minSubtotal = 699;
            else if (code === "DELICIOUS") minSubtotal = 249;

            if (subtotal>= minSubtotal) {
                setAppliedCoupon(code);
                alert(`Coupon ${code} applied successfully! 🎉`);
            } else {
                alert("Order value too low for this coupon!");
            }
        } else {
            alert("Invalid coupon code ❌");
        }
    };


    return (
        <div className="text-center m-4 p-4"> 
            <div className="flex justify-between items-center w-6/12 mx-auto">
            <h1 className="text-2xl font-bold">Your Cart </h1>
            {cartItems.length>0 && (
                <button
                    className="p-2 m-2 bg-red-300 hover:bg-red-400 duration-[.3s] text-black rounded-md font-medium"
                    onClick={() => dispatch(clearCart())}
                >
                    Clear Cart 🧹
                </button>
            )}
            </div>


            <div className="w-6/12 m-auto">
                {cartItems.length === 0 ? (
                <h1>Cart is empty, please add some items to continue!</h1>
            ) : (
            <>
                <ItemList items={cartItems} />

                {/**Coupons ka section */}
                <div className='mt-6 p-4 border rounded-md bg-gray-50 text-left'>
                    <h2 className="text-xl font-semibold mb-3"> Apply Coupons</h2>
                    
                    {/*Coupon Buttons */}
                    <div className="flex flex-wrap mb-4 gap-4">
                        <button 
                            className={`px-4 py-2 rounded-md border ${
                                appliedCoupon ==='FLAT100'
                                    ? 'bg-green-400 text-white'
                                    : 'bg-white hover:bg-gray-400 text-black'
                            }`}
                            onClick={() => setAppliedCoupon('FLAT100')}
                        >
                            FLAT ₹100 OFF
                        </button>
                        <button 
                            className={`px-4 py-2 rounded-md border ${
                                appliedCoupon ==='15%OFF'
                                    ? 'bg-green-400 text-white'
                                    : 'bg-white hover:bg-gray-400 text-black'
                            }`}
                            onClick={() => setAppliedCoupon('15%OFF')}
                        >
                            15% OFF on ₹299+
                        </button>
                    </div>

                    <div className="mb-2 text-gray-700">
                        <p className="font-semibold"> Available codes:</p>
                        <span className="font-semibold text-green-600">
                           <p> DELICIOUS: FLAT Rs. 80 off on orders above Rs. 249</p>
                            <p>MEALDEAL: FLAT Rs. 200 off on orders above Rs. 499</p>
                            <p>CELEBRATIONS: FLAT Rs. 250 off on orders above Rs. 699</p>
                        </span>
                    </div>

                    {/*Manual coupons input */}
                    <div className= "flex items-center gap-2">
                        <input
                            type="text"
                            placeholder="Enter coupon code"
                            value= {couponInput}
                            onChange={(e) => setCouponInput(e.target.value)}
                            className="border rounded-lg px-3 py-1 flex-1 focus:outline-none focus:ring-orange-400"
                        />
                        <button
                            onClick={handleCouponApply}
                            className="px-3 py-1 bg-orange-500 text-white rounded-lg hover:bg-orange-600"
                        >
                            Apply
                        </button>
                    </div>
                </div>

                    {/* Summary Section */}
                <div className="mt-6 p-4 border-t text-left">
                    <h2 className="text-xl font-semibold mb-3">Cart Summary</h2>

                    <div className="flex justify-between py-1">
                        <span>Subtotal</span>
                        <span>₹{subtotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between py-1">
                        <span>Delivery Fee</span>
                        <span>₹{deliveryFee}</span>
                    </div>
                    <div className="flex justify-between py-1">
                        <span>Handling Fee</span>
                        <span>₹{handlingFee}</span>
                    </div>
                    {discount >0 && (
                        <div className="flex justify-between py-1 text-green-600 font-medium">
                        <span>Discount</span>
                        <span>₹{discount.toFixed(2)}</span>
                        </div>
                    )}
                    <div className="flex justify-between py-2 border-t mt-2 font-bold text-lg">
                        <span>Total</span>
                        <span>₹{total.toFixed(2)}</span>
                    </div>

                    {/**Checkout ka button */}
                    <button className=" mt-4 w-full bg-blue-300 hover:bg-blue-400 text-black py-2 rounded-md font-bold">
                        Checkout
                    </button>

                </div>  
            </>
            )} 
            </div> 
        </div>
    );
};

export default Cart;