
import { useSelector, useDispatch } from 'react-redux';
import classes from './Counter.module.css';
import { counterAction } from '../store/index';

const Counter = () => {
  const dispatch = useDispatch()
  const counter = useSelector(state => state.counter.counter)
  const show = useSelector(state => state.counter.showCounter)

  const incrementHandle = () => {
    dispatch(counterAction.increment())
  }
  const increaseHandler = () => {
    dispatch(counterAction.increase(5))
  }

  const decrementHandle = () => {
    dispatch(counterAction.decrement())

  }

  const toggleCounterHandler = () => {
   dispatch(counterAction.toggleCounter())

  };

  return (
    <main className={classes.counter}>
      <h1>Redux Counter</h1>
      {show &&
        <div className={classes.value}>{counter}</div>}
      <div>
        <button onClick={incrementHandle}>Increment</button>
        <button onClick={increaseHandler}>Increment by + 5 </button>
        <button onClick={decrementHandle}>Decrement</button>
        {/* <button onClick={decrementHandle}>Decrement by 5</button> */}
      </div>

      <button onClick={toggleCounterHandler}>Toggle Counter</button>
    </main>
  );
};

export default Counter;





// import { useSelector, useDispatch } from 'react-redux';
// import classes from './Counter.module.css';
// import { counterAction } from '../store/index';

// const Counter = () => {
//   const dispatch = useDispatch()
//   const counter = useSelector(state => state.counter)
//   const show = useSelector(state => state.showCounter)

//   const incrementHandle = () => {
//     dispatch({ type: "increment" })
//   }
//   const increaseHandler = () => {
//     dispatch({ type: "increase", amount: 5 })
//   }

//   const decrementHandle = () => {
//     dispatch({ type: "decrement" })

//   }

//   const toggleCounterHandler = () => {
//     dispatch({ type: "toggle" })

//   };

//   return (
//     <main className={classes.counter}>
//       <h1>Redux Counter</h1>
//       {show &&
//         <div className={classes.value}>{counter}</div>}
//       <div>
//         <button onClick={incrementHandle}>Increment</button>
//         <button onClick={increaseHandler}>Increment by 5 </button>
//         <button onClick={decrementHandle}>Decrement</button>
//         {/* <button onClick={decrementHandle}>Decrement by 5</button> */}
//       </div>

//       <button onClick={toggleCounterHandler}>Toggle Counter</button>
//     </main>
//   );
// };

// export default Counter;
