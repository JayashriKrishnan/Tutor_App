import { createSlice } from '@reduxjs/toolkit'

const initialState = {
	items: [],
	status: 'idle',
	error: null,
}

const bookingsSlice = createSlice({
	name: 'bookings',
	initialState,
	reducers: {
		setBookings: (state, action) => {
			state.items = action.payload
			state.status = 'succeeded'
			state.error = null
		},
		setLoading: (state) => {
			state.status = 'loading'
		},
		setError: (state, action) => {
			state.status = 'failed'
			state.error = action.payload
		},
	},
})

export const { setBookings, setLoading, setError } = bookingsSlice.actions
export default bookingsSlice.reducer

