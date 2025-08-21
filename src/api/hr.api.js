import axios from './axiosInstance'

export const getUserByIdHRApi = async (id) => {
  const res = await axios.get(`/hr/employee/${id}`)
  return res.data
}

export const getAllUsersHRApi = async () => {
  const res = await axios.get('/hr/employee')
  return res.data
}

export const createUserHRApi = async (userData) => {
  const res = await axios.post('/hr/employee/upSert', userData)
  return res.data
} 
export const getEmployeeByCode = async (employeeCode) => {
  const res = await axios.get(`/hr/employee/${employeeCode}`)
  return res.data
}

export const deleteEmployee = async (employeeIds) => {
  const res = axios.delete('/hr/employee', { data: { employeeIds: employeeIds } })
  return res.data
}





// Position

export const getAllPositionsHRApi = async () => {
  const res = await axios.get('/hr/position')
  return res.data
}