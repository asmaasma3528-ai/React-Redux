import { createSlice } from "@reduxjs/toolkit";

const defaultState = {
  notes: [
    {
      text: "Waking up early in the morning at 4'o clock and going for a walk",
      createdAt: new Date(),
    },
    {
      text: "Having a bath and taking laptop to do the work on completing the project at 8'o clock",
      createdAt: new Date(),
    },
  ],
};

const notesSlice = createSlice({
  name: "notes",
  initialState: defaultState,
  reducers: {
    add: (state, action) => {
      state.notes.push({
        text: action.payload,
        createdAt: new Date().toString(),
      });
    },
    remove: (state, action) => {
      state.notes.splice(action.payload, 1);
    },
  },
});

export const notesReducer = notesSlice.reducer;
export const actions = notesSlice.actions;

// selector
export const noteState = (state) => state.notesReducer.notes;
