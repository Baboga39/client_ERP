import { createAsyncThunk } from '@reduxjs/toolkit'
import {
  deletePermissions,
  getAllPermissions,
  upSertPermission,
} from '../../api/auth.api'


export const fetchPermissionsThunk = createAsyncThunk(
  'permissions/fetchAll',
  async (_, { rejectWithValue }) => {
    try {
      const res = await getAllPermissions()
      return res.data
    } catch (error) {
      return rejectWithValue(error?.response?.data?.message || 'Failed to fetch permissions')
    }
  }
)


export const upSertPermissionsThunk = createAsyncThunk(
  'permissions/upsert',
  async (data, { rejectWithValue }) => {
    try {
      const res = await upSertPermission(data)
  
      return res.data
    } catch (error) {
      return rejectWithValue(error?.response?.data?.message || 'Failed to save permission')
    }
  }
)

export const deletePermissionsThunk = createAsyncThunk(
  'permissions/delete',
  async ({ids}, { rejectWithValue }) => {
    try {
      const res = await deletePermissions({ids})
      return res
    } catch (error) {
      return rejectWithValue(error?.response?.data?.message || 'Failed to delete permissions')
    }
  }
)
