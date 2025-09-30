import { createSlice } from '@reduxjs/toolkit'

const initialState = {
	items: [],
	status: 'idle',
	error: null,
}

const tutorsSlice = createSlice({
	name: 'tutors',
	initialState,
	reducers: {
		setTutors: (state, action) => {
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

export const { setTutors, setLoading, setError } = tutorsSlice.actions
export default tutorsSlice.reducer

