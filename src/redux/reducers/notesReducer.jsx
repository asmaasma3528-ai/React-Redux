//import { ADD_NOTES, DELETE_NOTES } from "../actions/notesActions";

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

const createNotesSlice = createSlice({
     name:"todo notes",
     initialState:defaultState,
     reducers:{
        add:(state, action) =>{
           state.notes.push({
             text:action.payload,
             createdAt:new Date()   
           })
        },

        delete:(state, action) => {
         state.notes.Slice(action.payload, 1);
        }
     }   
})

export const notesReducer = createNotesSlice.reducer;
export const actions = createNotesSlice.actions;

export const noteState = (state) => state.notesReducer.notes;
// export function notesReducer(state = defaultState, action) {
//   switch (action.type) {
//     case ADD_NOTES:
//       return {
//         ...state,
//         notes: [
//           ...state.notes,
//           {
//             text: action.text,
//             createdAt: new Date(),
//           },
//         ],
//       };
//     case DELETE_NOTES:
//       state.notes.splice(action.index, 1);
//       return {
//         ...state,
//         notes: [...state.notes],
//       };

//     default:
//       return state;
//   }
// }
