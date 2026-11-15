import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  name: "",
  address: "",
  phone_number: 0,
  city: "",
  district: "",
};

const formSlice = createSlice({
  name: "form",
  initialState,
  reducers: {
    createForm(action) {
      return action.payload;
    },

    updateField(state, action) {
      const { field, value } = action.payload;

      state[field] = value;
    },

    deleteForm() {
      return initialState;
    },
  },
});

export const { createForm, deleteForm, updateField } = formSlice.actions;

export default formSlice.reducer;
