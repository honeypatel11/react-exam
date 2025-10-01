import { createSlice } from '@reduxjs/toolkit'

const initialState = {
 
}

export const movieSlice = createSlice({
  name: 'movie',
  initialState,
  reducers: {
    
  },
})

export const { increment, decrement, incrementByAmount } = movieSlice.actions

export default movieSlice.reducer