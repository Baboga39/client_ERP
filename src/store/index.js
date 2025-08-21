import { configureStore } from '@reduxjs/toolkit'
import { persistStore, persistReducer } from 'redux-persist'
import storage from 'redux-persist/lib/storage'
import { combineReducers } from 'redux'

import authReducer from './auth/authSlice'
import roleReducer from './auth/roleSlice' 
import permissionReducer from './auth/permissionSlice'; 
import employeesReducer from './hr/employeeSlice'
import positionReducer from './hr/positionSlice'


const rootReducer = combineReducers({
  auth: authReducer,
  roles: roleReducer, 
  permissions: permissionReducer,
  employees: employeesReducer,
  positions: positionReducer, 
})

const persistConfig = {
  key: 'root',
  storage,
  whitelist: ['auth'], // 👈 thêm 'roles' nếu bạn muốn persist luôn role
}

const persistedReducer = persistReducer(persistConfig, rootReducer)

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }),
})

export const persistor = persistStore(store)
