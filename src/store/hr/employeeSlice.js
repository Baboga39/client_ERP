import { createSlice } from '@reduxjs/toolkit'
import { deleteUserThunk, fetchAllUsersThunk, upSertUserThunk } from './employeeThunk';




const employeesSlice = createSlice({
  name: 'employees',
  initialState: {
    employees: [],
    loading: false,
    refetching: false,
    error: null,
  },
  reducers: {
   
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchAllUsersThunk.pending, (state) => {
        if (state.employees.length === 0) {
          state.loading = true;
        } else {
          state.refetching = true;
        }
        state.error = null;
      })
      .addCase(fetchAllUsersThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.refetching = false;
        state.employees = action.payload;
      })
      .addCase(fetchAllUsersThunk.rejected, (state, action) => {
        state.loading = false;
        state.refetching = false;
        state.error = action.payload;
      })
      .addCase(upSertUserThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(upSertUserThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.employees.push(action.payload);
      })
      .addCase(upSertUserThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(deleteUserThunk.fulfilled, (state, action) => {
        const deletedIds = action.payload;
        state.employees = state.employees.filter(
          (employee) => !deletedIds.includes(employee.id)
        );
      })
  },
});

export default employeesSlice.reducer
