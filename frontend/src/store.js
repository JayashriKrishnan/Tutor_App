import { configureStore } from '@reduxjs/toolkit'
import authReducer from './features/auth/authSlice.js'
import tutorsReducer from './features/tutors/tutorsSlice.js'
import bookingsReducer from './features/bookings/bookingsSlice.js'

export const store = configureStore({
	reducer: {
		auth: authReducer,
		tutors: tutorsReducer,
		bookings: bookingsReducer,
	},
})

export const selectState = (state) => state

