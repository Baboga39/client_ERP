import { createAsyncThunk } from '@reduxjs/toolkit'
import { getAllPositionsHRApi } from '../../api/hr.api'

export const fetchAllPositionsThunk = createAsyncThunk(
  'positions/fetchAll',
  async (_, { rejectWithValue }) => {
    try {
      const res = await getAllPositionsHRApi()
      return res.data
    } catch (error) {
      return rejectWithValue(error?.response?.data?.message || 'Failed to fetch positions')
    }
  }
)
