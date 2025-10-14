import RestaurantCard from "./restaurantCard";
import { useContext, useEffect, useState } from "react";
import useOnlineStatus from "../utils/useOnlineStatus";
import UserContext from "../utils/UserContext";

const Body = () => {
  // local state variable
  const [listOfRestaurants, setListOfRestaurants] = useState([]);
  const [filteredRestaurant, setFilteredRestaurant]= useState([]);

  const[searchText, setSearchText]= useState("");


  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const data = await fetch(
      "https://www.swiggy.com/dapi/restaurants/list/v5?lat=28.616995&lng=77.37361&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING"
    );
    const json = await data.json();
    console.log("All cards:", json?.data?.cards);

    // Update state- optional chaining
    const restaurants= 
      json?.data?.cards?.find((c)=> c?.card?.card?.gridElements?.infoWithStyle?.restaurants)?.card?.card?.gridElements?.infoWithStyle?.restaurants || []


    console.log("Fetched restaurants:", restaurants);

  setListOfRestaurants(restaurants);
  setFilteredRestaurant(restaurants);
  };


  const onlineStatus= useOnlineStatus();

  if(onlineStatus==false) {
    return (
      <h1>Looks like you're offline!! Please check your internet connection</h1>
    );
  };

  const {loggedInUser, setUserName}= useContext(UserContext);

  return (
    <div className="body">
      <div className="flex justify-between">
        <div className="search m-4 p-4">
            <input type="text" className="border border-solid border-black" 
            value={searchText} 
            onChange={(e) => {
                setSearchText(e.target.value);
            }}/>
            <button className="px-4 py-2 bg-lime-100 m-4 rounded-lg" 
            onClick={() => {
                console.log(searchText);

                const filteredRestaurant= listOfRestaurants.filter((res) => 
                    res.info.name.toLowerCase().includes(searchText.toLowerCase())
                )
                setFilteredRestaurant(filteredRestaurant);
            }}
            >
                
                Search </button>
             </div>

        <div className="search m-4 p-4 flex items-center">
          <label htmlFor="name" className="font-medium">
            UserName :{' '} 
          </label>
            <input className="border border-black border-solid" 
            value={loggedInUser}
            onChange={(e) => setUserName(e.target.value)}/>
        </div>

        
        <div className="search m-4 p-4 flex items-center space-x-4">
            {/* top-rated button*/}
            <button
            className="px-4 py-2 bg-amber-100 rounded-lg"
            onClick={() => {
              const filteredList=listOfRestaurants.filter (
                  (res) =>  Number(res.info.avgRating) > 4.2
              );
              setFilteredRestaurant(filteredList);
            }}
          >
            Top Rated Restaurants
          </button>

          <button 
            className="px-4 py-2 bg-blue-100 rounded-lg hover:bg-blue-200 transition"
            onClick={() => {
              setFilteredRestaurant(listOfRestaurants);
            }}
            >
              Show All
            </button>
        </div>
    </div>

      {/* Restaurant List */}
      <div className="flex flex-wrap">
          {console.log("Filtered restaurants:", filteredRestaurant)}

        {filteredRestaurant.length === 0 ? (
          <h2>No restaurants found 😢</h2>
        ) : (
          filteredRestaurant.map((restaurant, index) => (
            <RestaurantCard key={restaurant.info.id} resData={restaurant} index={index} />
        ))
      )}
      </div>
    </div>
  );
};

export default Body;