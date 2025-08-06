import { createSlice } from "@reduxjs/toolkit"

const initialState={
    filterdata:{isFilter:false}
}

const {actions,reducer} = createSlice({
     name: "cart",
  initialState,
  reducers: {
    UpdateFilterData: (state, action) => {
      state.filterdata = action.payload;
    },
  },
})

export const { UpdateFilterData } = actions

export default reducer