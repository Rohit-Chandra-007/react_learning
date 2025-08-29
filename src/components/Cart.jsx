import {useReducer} from "react";

const initialState = {
  items: [],
  total: 0
};

function cartReducer(state, action) {
  switch (action.type) {
    case "ADD_ITEM": {
      const updatedItems = [...state.items, action.payload];
      const updatedTotal = updatedItems.reduce((sum, item) => sum + item.price, 0);
      return {items: updatedItems, total: updatedTotal};
    }
    case "REMOVE_ITEM": {
      const updatedItems = state.items.filter(item => item.id !== action.payload);
      const updatedTotal = updatedItems.reduce((sum, item) => sum + item.price, 0);
      return {items: updatedItems, total: updatedTotal};
    }
    case "CLEAR_CART":
      return initialState;
    default:
      return state;
  }
}

export default function Cart() {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  const addSampleItem = () =>
    dispatch({type: "ADD_ITEM", payload: {id: Date.now(), name: "Book", price: 299}});

  return (
    <div>
      <h2>Cart</h2>
      <ul>
        {state.items.map(item => (
          <li key={item.id}>
            {item.name} — ₹{item.price}
            <button onClick={() => dispatch({type: "REMOVE_ITEM", payload: item.id})}>
              Remove
            </button>
          </li>
        ))}
      </ul>
      <p><strong>Total:</strong> ₹{state.total}</p>
      <button onClick={addSampleItem}>Add Item</button>
      <button onClick={() => dispatch({type: "CLEAR_CART"})}>Clear Cart</button>
    </div>
  );
}