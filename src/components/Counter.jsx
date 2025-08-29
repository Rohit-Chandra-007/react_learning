import {useReducer} from "react";

const counterReducer = (state, action) => {
  console.log(state, action);
  switch (action.type) {
    case "INCREMENT":
      return {count: state.count + 1};
    case "DECREMENT":
      return {count: state.count - 1};
    default:
      return state;
  }
};

export default function Counter() {
  const [state, dispatch] = useReducer(counterReducer, {count: 0});

  return (
    <div>
      <p>Count: {state.count}</p>
      <button onClick={() => dispatch({type: "INCREMENT"})}>+</button>
      <button onClick={() => dispatch({type: "DECREMENT"})}>-</button>
    </div>
  );
}