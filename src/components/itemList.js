import { useDispatch, useSelector } from "react-redux";
import { addItem, increaseQuantity, decreaseQuantity } from "../utils/cartSlice";

const ItemList = ({ items }) => {
  const dispatch = useDispatch();
  const cartItems = useSelector((store) => store.cart.items);

  // Get current quantity of an item in the cart
  const getQuantity = (itemID) => {
    const item = cartItems.find((cartItem) => cartItem.itemID === itemID);
    return item ? item.quantity : 0;
  };

  const handleAddItem = (item) => {
    console.log("Adding to cart:", item);
    dispatch(addItem(item));
  };

  const handleIncrease = (itemID) => {
    dispatch(increaseQuantity(itemID));
  };

  const handleDecrease = (itemID) => {
    dispatch(decreaseQuantity(itemID));
  };

  return (
    <div className="flex flex-col gap-4">
      {items.map((item) => {
        const quantity = getQuantity(item.itemID);

        return (
          <div
            key={item.itemID}
            className="flex justify-between items-center border-b p-3"
          >
            {/* Item Info */}
            <div className="flex-1">
              <h3 className="font-semibold">{item.itemName}</h3>
              <p className="text-sm text-gray-600">{item.itemDescription}</p>
              <p className="font-medium">₹{item.itemPrice}</p>
            </div>

            {/* Item Image */}
            <div className="w-24 h-24 flex-shrink-0 ml-4">
              <img
                src={item.imageUrl}
                alt={item.itemName}
                className=" object-cover rounded-md"
              />
            </div>

            {/* Add / Quantity Buttons */}
            <div className=" text-black ml-4 flex flex-col items-center justify-center">
              {quantity === 0 ? (
                <button
                  className="px-4 py-1 bg-green-500 text-black rounded-md hover:bg-green-600 transition"
                  onClick={() => handleAddItem(item)}
                >
                  Add
                </button>
              ) : (
                <div className="flex items-center gap-2">
                  <button
                    className="px-3 py-1 bg-gray-200 rounded-md hover:bg-gray-300"
                    onClick={() => handleDecrease(item.itemID)}
                  >
                    -
                  </button>
                  <span className="font-semibold">{quantity}</span>
                  <button
                    className="px-3 py-1 bg-gray-200 rounded-md hover:bg-gray-300"
                    onClick={() => handleIncrease(item.itemID)}
                  >
                    +
                  </button>
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default ItemList;
