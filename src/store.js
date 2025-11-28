import { configureStore } from "@reduxjs/toolkit";
import todoReducer from './Components/todoSlice'
const store = configureStore({

    reducer: {
        todos: todoReducer,
    },
});

export default store;