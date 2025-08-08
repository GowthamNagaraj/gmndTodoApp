import { createSlice } from "@reduxjs/toolkit";

const initialState = [];

const taskslice = createSlice({
  name: "tasks",
  initialState,
  reducers: {
    addTasks: (state, action) => {
      state.push({
        id: state.length + 1, // ✅ use current state length, not initialState
        task: action.payload,
        isClose: false,
      });
    },
    updateTask: (state, action) => {
      return state.map((task) =>
        task.id === action.payload ? { ...task, isClose: true } : task
      );
    },
    closeTask: (state, action) => {
      return state.filter((task) => task.id !== action.payload);
    },
  },
});

export const { addTasks, updateTask, closeTask } = taskslice.actions;
export default taskslice.reducer;
