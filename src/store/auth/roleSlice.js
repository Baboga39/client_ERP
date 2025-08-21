import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { getRolesWithPermissions } from '../../api/auth.api'

export const fetchRolesWithPermissions = createAsyncThunk(
  'roles/fetchWithPermissions',
  async (_, { rejectWithValue }) => {
    try {
      const data = await getRolesWithPermissions()
      return data 
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Fetch roles failed')
    }
  }
)

const roleSlice = createSlice({
  name: 'roles',
  initialState: {
    roles: [],
    loading: false,
    refetching: false,
    error: null,
  },
  reducers: {
     removeRolesLocally: (state, action) => {
      const idsToRemove = action.payload;
      state.roles = state.roles.filter((role) => !idsToRemove.includes(role.id));
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchRolesWithPermissions.pending, (state) => {
        if (state.roles.length === 0) {
          state.loading = true;
        } else {
          state.refetching = true;
        }
        state.error = null;
      })
      .addCase(fetchRolesWithPermissions.fulfilled, (state, action) => {
        state.loading = false;
        state.refetching = false;
        state.roles = action.payload.data;
      })
      .addCase(fetchRolesWithPermissions.rejected, (state, action) => {
        state.loading = false;
        state.refetching = false;
        state.error = action.payload;
      });
  },
});
export const { removeRolesLocally } = roleSlice.actions;

export default roleSlice.reducer
