import { createSlice } from "@reduxjs/toolkit";
import {
  addPermissionsToRoleThunk,
  deleteRolesThunk,
  getAllPermission,
  getUserThunk,
  loginThunk,
  removePermissionsFromRoleThunk,
  upSertRoleThunk,
} from "./authThunk";
import { fetchRolesWithPermissions } from "./roleSlice";

const authSlice = createSlice({
  name: "auth",
  initialState: {
    token: null,
    refreshToken: null,
    loading: false,
    user: null,
    error: null,
    permissions: [],
  },
  reducers: {
    logout: (state) => {
      state.token = null;
      localStorage.removeItem("token");
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.refreshToken = action.payload.refreshToken;
        state.token = action.payload.token;
      })
      .addCase(loginThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(getUserThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getUserThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
      })
      .addCase(getUserThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(getAllPermission.fulfilled, (state, action) => {
        state.permissions = action.payload;
        state.loading = false;
      })
      .addCase(getAllPermission.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(getAllPermission.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(removePermissionsFromRoleThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(removePermissionsFromRoleThunk.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(removePermissionsFromRoleThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(addPermissionsToRoleThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(addPermissionsToRoleThunk.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(addPermissionsToRoleThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(upSertRoleThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(upSertRoleThunk.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(upSertRoleThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(deleteRolesThunk.pending, (state)=>{
        state.loading = true
      })
      .addCase(deleteRolesThunk.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(deleteRolesThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

  },
});

export const { logout } = authSlice.actions;
export default authSlice.reducer;
