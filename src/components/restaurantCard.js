import { useContext } from "react";
import { IMG_CDN_URL } from "../utils/constants";
import { Link } from "react-router-dom";
import UserContext from "../utils/UserContext";

const RestaurantCard = ({ resData, index }) => {

    const {loggedInUser}= useContext(UserContext);

    if (!resData?.info) return null;

    

  return (
    <div className="m-4 p-4 w-[200px]  rounded-lg bg-gray-100 hover:bg-gray-200 text-center sm:text-left ">
      <Link to={`/restaurants/${index + 1}`} style={{ textDecoration: "none", color: "inherit" }}>
        <img
            className="rounded-lg"
            alt="res-logo"
            src={IMG_CDN_URL + resData.info.cloudinaryImageId}
            onError={(e) => (e.target.src = "/placeholder.png")} // fallback if missing
        />
        <h3 className="font-bold py-4 text-l">{resData.info.name}</h3>
        <h4>{resData.info.cuisines.join(", ")}</h4>
        <h4>{resData.info.avgRating}</h4>
        <h4>{resData.info.costForTwo}</h4>
        <h4>{resData.info.deliveryTime}</h4>
        <h4>{resData.info.sla.slaString}</h4>
        <h4>User: {loggedInUser} </h4>
      </Link>  
    </div>
  );
};

export default RestaurantCard;