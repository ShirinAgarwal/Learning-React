import { useState, useEffect, useContext } from "react";
import {LOGO_URL} from "../utils/constants.js";
import { Link } from "react-router-dom";
import useOnlineStatus from "../utils/useOnlineStatus.js";
import UserContext from "../utils/UserContext.js";
import { useSelector } from "react-redux";
import LoginPopup from "./LoginPopup.js";


const Header = () => {
    const onlineStatus = useOnlineStatus();
    const [btnNameReact, setBtnNameReact]= useState("Login");
    const [showLogin, setShowLogin] = useState(false);

// if no dependency array=> use effect is called on every render
// if dependency array is empty= [] => useEffect is called on initial render (just once)
// if dependency array is [btnNameReact] => useEffect is called every time btnNameReact is updated

 useEffect(() => {
    console.log("useEffect called");
  }, []);

  const {loggedInUser}= useContext(UserContext);
  //console.log(loggedInUser);

  // Subscribing to the store using a Selector
  const cartItems = useSelector((store) => store.cart.items);
  console.log("Cart store data:", cartItems);
  const totalCount = cartItems.reduce((total, item) => total + item.quantity, 0);
  console.log(cartItems);

    return (
        <div className="flex flex-col sm:flex-row justify-between bg-pink-100 shadow-lg sm:bg-yellow-50 lg:bg-green-50 p-4">
            <div className="logo-container mb-2 sm:mb-0">
                <img className="w-40" src={LOGO_URL} alt="Logo"/>
            </div>
            <div className="flex flex-col sm:flex-row items-start sm:items-center">
                <ul className="flex flex-col sm:flex-row p-0 m-0 space-y-2 sm:space-y-0 sm:space-x-4">
                    <li className="px-4">
                        Online Status: {onlineStatus ?"✅" :"🔴" }
                    </li>
                    <li className="px-4"> <Link to="/"> Home  </Link> </li>
                    <li className="px-4"> <Link to="/about"> About us </Link>  </li>
                    <li className="px-4"> <Link to="/contact"> Contact us </Link></li>
                    
                    <li className="px-4 font-bold text-xl"> <Link to="/cart"> 
                        Cart - ({totalCount} items) </Link> </li>

                    <li>
                        <button className="px-4 py-1 bg-fuchsia-300 text-black rounded-lg hover:bg-fuchsia-400"
                        onClick={() => setShowLogin(true)}
                        >
                            Login/Register
                        </button>
                    </li>

                    {/* <button 
                    className="px-4 py-1 bg-fuchsia-200 rounded-lg"
                    onClick={() => {
                        btnNameReact=="Login"
                        ? setBtnNameReact("Logout")
                        : setBtnNameReact("Login");
                    }}
                    >
                        {btnNameReact}
                    </button>
                    <li className="px-4 font-bold" >{loggedInUser}</li>  */}

                    {loggedInUser && (
                        <li className="px-4 font-bold"> Hi, {loggedInUser}</li>
                    )}
                </ul>
            </div>
            {showLogin && <LoginPopup onClose= {() => setShowLogin(false)} /> }
        </div>
    );
};

export default Header;