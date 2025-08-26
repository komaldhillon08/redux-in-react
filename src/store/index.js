
import { createSlice, configureStore } from "@reduxjs/toolkit";

const initialCounterState = {
    counter: 0,
    showCounter: true
};

const counterSlice = createSlice({
    name: "counter",
    initialState: initialCounterState,
    reducers: {
        increment(state) {
            state.counter++;
        },
        decrement(state) {
            state.counter--;
        },
        increase(state, action) {
            state.counter = state.counter + action.payload;
        },
        toggleCounter(state) {
            state.showCounter = !state.showCounter
        },
    }
})

// create the other slice in this 

const initialAuthState = {
    isAuthentication: false,

}

const authSlice = createSlice({
    name: "authentication",
    initialState: initialAuthState,
    reducers: {
        login(state) { state.isAuthentication = true },
        logout(state) { state.isAuthentication = false },
    }

})




const store = configureStore({
    reducer: {
        counter: counterSlice.reducer,
        auth: authSlice.reducer,
    }
});
export const counterAction = counterSlice.actions;
export const authAction = authSlice.actions;

export default store;

/* import { createStore } from "redux";

const counterReducer = (state = initialState, action) => {
    if (action.type === "increment") {
        return {
            counter: state.counter + 1,
            showCounter: state.showCounter,
        }
    }
    if (action.type === "decrement") {
        return {
            counter: state.counter - 1,
            showCounter: state.showCounter,

        }
    }
    if (action.type === "increase") {
        return {
            counter: state.counter + action.amount,
            showCounter: state.showCounter,

        }
    }
    if (action.type === "toggle") {
        return {
            showCounter: !state.showCounter,
            counter: state.counter,
        }
    }

    return state;
};

const store = createStore(counterReducer);

export default store;   
 */