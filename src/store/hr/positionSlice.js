import { createSlice } from '@reduxjs/toolkit'
import { fetchAllPositionsThunk } from './positionThunk'

const positionsSlice = createSlice({
  name: 'positions',
  initialState: {
    positions: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchAllPositionsThunk.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchAllPositionsThunk.fulfilled, (state, action) => {
        state.loading = false
        state.positions = action.payload
      })
      .addCase(fetchAllPositionsThunk.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
  },
})

export default positionsSlice.reducer
