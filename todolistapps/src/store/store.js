// store/store.js
import { configureStore } from "@reduxjs/toolkit";
import tasksReducer from "@/store/slice/taskslice"; // singular reducer name

export const store = configureStore({
  reducer: {
    tasks: tasksReducer, // matches the slice name in taskslice.js
  },
});
