import { createAsyncThunk } from '@reduxjs/toolkit'
import { getHistories } from '../../api/histories'

export const fetchHistoriesThunk = createAsyncThunk(
  'history/fetchAll',
  async (arg = {}, { rejectWithValue }) => {
    try {
      const res = await getHistories(arg)            
      return res?.data ?? res
    } catch (error) {
      return rejectWithValue(error?.response?.data?.message || error.message || 'Failed to fetch histories')
    }
  }
)