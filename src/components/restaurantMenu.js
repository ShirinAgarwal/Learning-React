import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import RestaurantCategory from "./RestaurantCategory";

const RestaurantMenu = () => {
  const { resId } = useParams();
  const [menuItems, setMenuItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showItems, setShowItems] = useState(true);

  useEffect(() => {
    fetchMenu();
  }, [resId]);

  const fetchMenu = async () => {
    try {
      const res = await fetch(
        `https://fakerestaurantapi.runasp.net/api/Restaurant/${resId}/menu`
      );
      const data = await res.json();
      setMenuItems(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Error fetching menu:", err);
      setMenuItems([]);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <h2>Loading menu...</h2>;

  return (
    <div className="menu text-center">
      <Link
        to="/"
        className="px-4 py-2 ml-4 font-bold text-black bg-green-400 rounded-md hover:bg-green-500"
      >
        &larr; Back
      </Link>

      <h1 className="my-6 text-2xl font-bold">Restaurant {resId}</h1>

      <RestaurantCategory
        items={menuItems}
        showItems={showItems}
        toggleShow={() => setShowItems(!showItems)}
      />
    </div>
  );
};

export default RestaurantMenu;
