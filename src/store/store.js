import { configureStore } from "@reduxjs/toolkit";
import todoReducers from '../Features/Todo/todosliice.js';

export const store = configureStore({
    reducer :  todoReducers
    
})