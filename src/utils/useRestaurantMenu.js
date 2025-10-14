import { useEffect, useState } from "react";
import { MENU_API } from "../utils/constants"; 

// MENU_API = "https://fakerestaurantapi.runasp.net/api/Restaurant/"

const useRestaurantMenu = (resId) => {
  const [menuData, setMenuData] = useState(null);

  useEffect(() => {
    fetchData();
  }, [resId]);

  const fetchData = async () => {
    try {
      const response = await fetch(`${MENU_API}${resId}/menu`);
      const json = await response.json();

      if (Array.isArray(json)) {
        setMenuData(json); // API returns an array of categories
      } else {
        console.error("Unexpected API response:", json);
        setMenuData([]);
      }
    } catch (err) {
      console.error("Error fetching menu:", err);
      setMenuData([]);
    }
  };

  return menuData;
};

export default useRestaurantMenu;
