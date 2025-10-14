// src/components/RestaurantCategory.js
import ItemList from "./ItemList";

const RestaurantCategory = ({ items, showItems, toggleShow, title }) => {
  return (
    <div className="w-11/12 md:w-6/12 text-black mx-auto my-4 bg-gray-50 shadow-lg p-4 rounded-lg">
      {/* Accordion Header */}
      <div
        className="flex justify-between items-center cursor-pointer"
        onClick={toggleShow}
      >
        <span className="font-bold text-lg">
          {title} ({items.length})
        </span>
        <span className="text-xl">🔽</span>
      </div>

      {/* Accordion Body */}
      {showItems && <ItemList items={items} />}
    </div>
  );
};

export default RestaurantCategory;



