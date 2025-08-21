import { createAsyncThunk } from '@reduxjs/toolkit'
import { createUserHRApi, deleteEmployee, getAllUsersHRApi, getEmployeeByCode } from '../../api/hr.api'
'../../api/auth.api'

export const fetchAllUsersThunk = createAsyncThunk(
  'employees/fetchAll',
  async (_, { rejectWithValue }) => {
    try {
      const res = await getAllUsersHRApi()
      return res.data
    } catch (error) {
      return rejectWithValue(error?.response?.data?.message || 'Failed to fetch permissions')
    }
  }
)

export const upSertUserThunk = createAsyncThunk(
  'employees/register',
  async (data, { rejectWithValue }) => {
    try {
      const res = await createUserHRApi(data)
      return res.data
    } catch (error) {
      return rejectWithValue(error?.response?.data?.message || 'Failed to register user')
    }     
  })

export const getEmployeeByCodeThunk = createAsyncThunk(
  'employees/getByCode',
  async (employeeCode, { rejectWithValue }) => {    
    try {
      const res = await getEmployeeByCode(employeeCode)
      return res.data
    } catch (error) {
      return rejectWithValue(error?.response?.data?.message || 'Failed to fetch permissions')
    }
  }
)

export const deleteUserThunk = createAsyncThunk(
  "employees/deleteUser",
  async (employeeIds, { rejectWithValue }) => {
    try {
      const arr = Array.isArray(employeeIds) ? employeeIds : [employeeIds];
      await deleteEmployee(arr);

      return arr; 
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  }
);
