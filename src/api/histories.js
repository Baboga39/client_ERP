import axios from './axiosInstance'


export const getHistories = async () => {
  const res = await axios.get('/logging')
  return res.data
}