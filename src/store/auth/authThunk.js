import { createAsyncThunk } from '@reduxjs/toolkit'
import { loginApi, getAllPermissions, removePermissionsFromRole, addPermissionsToRole, upSertRole, deleteRoles } from '../../api/auth.api'
import { extractUserIdFromToken } from '../../lib/utils'
import { getUserByIdHRApi } from '../../api/hr.api'
import { fetchRolesWithPermissions } from '../auth/roleSlice'; 

export const loginThunk = createAsyncThunk(
  'auth/login',
  async ({ email, password }, { rejectWithValue }) => {
    try {
      const res = await loginApi(email, password)

      if (res.success) {
        const { accessToken, refreshToken } = res.data
        localStorage.setItem('token', accessToken)
        localStorage.setItem('refreshToken', refreshToken)
        localStorage.removeItem("selectedTheme")
        return {
          token: accessToken,
          refreshToken,
          message: res.message
        }
      } else {
        return rejectWithValue(res.message)
      }
    } catch (error) {
      return rejectWithValue(error?.response?.data?.message || 'Unknown error')
    }
  }
)


export const getUserThunk = createAsyncThunk(
  'auth/getUser',
  async (_, { getState, rejectWithValue }) => {
    try {
      const token = getState().auth.token
      const decoded  = extractUserIdFromToken(token)

      if (!decoded.id) return rejectWithValue('Invalid token')

      const res = await getUserByIdHRApi(decoded.employeeCode)
      return res.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch user')
    }
  }
)

export const getAllPermission = createAsyncThunk(
  'auth/getAllPermissions',
  async (_, { rejectWithValue }) => {
    try {
      const res = await getAllPermissions()
      return res.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch permissions')
    }
  }
)


export const removePermissionsFromRoleThunk = createAsyncThunk(
  "auth/removePermissionsFromRole",
  async ({ roleId, permissionIds }, { rejectWithValue }) => {
    try {
      const res = await removePermissionsFromRole({ roleId, permissionIds });
      return res.data;
    } catch (error) {
      return rejectWithValue(error?.response?.data?.message || "Failed to remove permissions");
    }
  }
);

export const addPermissionsToRoleThunk = createAsyncThunk(
  "auth/addPermissionsToRole",
  async ({ roleId, permissionIds }, { rejectWithValue }) => {
    try {
      const res = await addPermissionsToRole({ roleId, permissionIds });
      
      return res.data;

    } catch (error) {
      return rejectWithValue(error?.response?.data?.message || "Failed to add permissions");
    }
  }
);

export const upSertRoleThunk = createAsyncThunk(
  "auth/upsertRole",
  async (data, { rejectWithValue }) => {
    try {
      const res = await upSertRole(data);
      return res.data;
    } catch (error) {
      return rejectWithValue(error?.response?.data?.message || "Failed to upsert role");
    }
  }
);

export const deleteRolesThunk = createAsyncThunk(
  'auth/deleteRoles',
  async (roleIds, { rejectWithValue, dispatch }) => {
    try {
      const res = await deleteRoles({ ids: roleIds });
      if (res.success) {
        dispatch(fetchRolesWithPermissions());
      }
      return res.data;
    } catch (error) {
      return rejectWithValue(
        error?.response?.data?.message || 'Failed to delete roles'
      );
    }
  }
);