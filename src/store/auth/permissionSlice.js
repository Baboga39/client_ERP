import { createSlice } from "@reduxjs/toolkit";
import {
  deletePermissionsThunk,
  fetchPermissionsThunk,
  upSertPermissionsThunk,
} from "./permissionThunk";
import { add } from "date-fns";

const permissionSlice = createSlice({
  name: "permissions",
  initialState: {
    list: [],
    loading: false,
    error: null,
  },
  reducers: {
    removeLocalPermission: (state, action) => {
      const idsToRemove = Array.isArray(action.payload)
        ? action.payload
        : [action.payload];
      state.list = state.list.filter(
        (permission) => !idsToRemove.includes(permission.id)
      );
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchPermissionsThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchPermissionsThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.list = action.payload;
      })
      .addCase(fetchPermissionsThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || action.error.message;
      })
      .addCase(upSertPermissionsThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deletePermissionsThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
      });
  },
});
export const { removeLocalPermission } = permissionSlice.actions;

export default permissionSlice.reducer;
