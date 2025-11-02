import { configureStore } from '@reduxjs/toolkit';
import authReducer from './app/redux/features/auth/authSlice';
import accountReducer from './app/redux/features/account/accountSlice';
import recordsReducer from 'app/redux/features/records/recordsSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    account: accountReducer,
    records: recordsReducer
  },
  middleware: (getDefaultMiddleware) => getDefaultMiddleware({ serializableCheck: false }),
});
