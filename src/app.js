import React, { lazy, Suspense, useState} from "react";
import ReactDOM from "react-dom/client";
import Header from "./components/header";
import Body from "./components/body";
// import About from "./components/about";
import { createBrowserRouter, RouterProvider, Outlet } from "react-router-dom";
import Contact from "./components/contact";
import Error from "./components/error";
import RestaurantMenu from "./components/restaurantMenu";
import UserContext from "./utils/UserContext";
import { useEffect } from "react";
import { Provider } from "react-redux";
import appStore from "./utils/appStore";
import Cart from "./components/cart";

/**
 * Header
 *  - logo
 *  - nav items
 * Body
 *  - search
 *  - RestaurantContainer
 *  - RestaurantCard
 *      -img
 *      -name of res, star rating, cuisines
 * Footer
 *  - copyright
 *  - links
 *  - address
 *  - contact
 * 
 */

const About= lazy(() => import ("./components/about"));

const AppLayout = () => {
    const [UserName, setUserName]= useState("");

    useEffect (() => {
        const data= {
            name: "Shirin Ag",
        };
        setUserName(data.name);
    }, []);

    return (
        <Provider store={appStore}>
        <UserContext.Provider value={{ loggedInUser: UserName, setUserName }}>
            <div className="App">
            <Header/>
            <Outlet/>
            </div>  
        </UserContext.Provider>
        </Provider>
    );
};

const appRouter= createBrowserRouter( [
    {
        path: "/",
        element: <AppLayout/>,
        children: [
            {
                path:"/",
                element:<Body/>,
            },
            {
                path:"/about",
                element: <Suspense fallback={<h1>Loading...</h1>}>
                    <About/>
                </Suspense>,
            },
            {
                path:"/contact",
                element: <Contact/>,
            },
            {
                path: "/restaurants/:resId",
                element: <RestaurantMenu/>,
            },
            {
                path: "/cart",
                element: <Cart/>
            }
        ],
        errorElement: <Error/>
    },
]);

const root=ReactDOM.createRoot(document.getElementById('root'));

root.render(<RouterProvider router={appRouter} />);