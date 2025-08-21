import axios from './axiosInstance'

export const loginApi = async (email, password) => {
  const res = await axios.post('/auth/login', { email, password })
  return res.data
}

export const getRolesWithPermissions = async () => {
  const response = await axios.get('/auth/roles/roleWithPermissions')
  return response.data
}

export const getAllPermissions = async () => {
  const response = await axios.get('auth/permissions/all')
  return response.data
}

export const removePermissionsFromRole = async ({ roleId, permissionIds }) => {
  const res = await axios.post("/auth/permissions/removeFromRole", {
    roleId,
    permissionIds,
  });
  return res.data;
};

export const addPermissionsToRole = async ({ roleId, permissionIds }) => {
  const res = await axios.post("/auth/permissions/addToRole", {
    roleId,
    permissionIds,
  });
  return res.data;
};

export const upSertRole = async (data) => {
  const res = await axios.post('/auth/roles/upsert', data)
  return res.data
}

export const deleteRoles = async (data) =>{
  const res = await axios.delete('/auth/roles/delete', { data })
  return res
}


export const upSertPermission = async (data) => {
  const res = await axios.post('/auth/permissions/upSert', data)
  return res.data
}

export const deletePermissions = async (data) => {
  const res = await axios.delete('/auth/permissions/delete', { data })
  return res.data
}