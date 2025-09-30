import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import axios from 'axios'

// Base URL for the backend API (Ensure your backend is running on this port)
const API_BASE_URL = 'http://localhost:4000/auth/' 

const initialState = {
	user: null,
	token: null,
	status: 'idle', // 'idle' | 'loading' | 'succeeded' | 'failed'
	error: null,
}

// Async Thunk for User Signup (REMOVED 'export' HERE)
const signupUser = createAsyncThunk(
	'auth/signup',
	async (userData, { rejectWithValue }) => {
		try {
			const response = await axios.post(API_BASE_URL + 'signup', userData)
			return response.data
		} catch (err) {
			// Catch specific error message from backend
			return rejectWithValue(err.response?.data?.message || 'Signup failed')
		}
	}
)

// Async Thunk for User Login (REMOVED 'export' HERE)
const loginUser = createAsyncThunk(
	'auth/login',
	async (credentials, { rejectWithValue }) => {
		try {
			const response = await axios.post(API_BASE_URL + 'login', credentials)
			// Response contains { token, user }
			return response.data
		} catch (err) {
			// Catch specific error message from backend
			return rejectWithValue(err.response?.data?.message || 'Login failed')
		}
	}
)

const authSlice = createSlice({
	name: 'auth',
	initialState,
	reducers: {
		// Used by the logout function
		logout: (state) => {
			state.user = null
			state.token = null
            state.status = 'idle'
            state.error = null
		},
	},
	extraReducers: (builder) => {
		builder
			// --- Login Handlers ---
			.addCase(loginUser.pending, (state) => {
				state.status = 'loading'
                state.error = null
			})
			.addCase(loginUser.fulfilled, (state, action) => {
				state.status = 'succeeded'
				state.user = action.payload.user
				state.token = action.payload.token
				state.error = null
			})
			.addCase(loginUser.rejected, (state, action) => {
				state.status = 'failed'
				state.error = (action.payload) || 'Login Failed'
				state.user = null
				state.token = null
			})
			// --- Signup Handlers ---
			.addCase(signupUser.pending, (state) => {
				state.status = 'loading'
                state.error = null
			})
			.addCase(signupUser.fulfilled, (state) => {
				state.status = 'succeeded'
				state.error = null
			})
			.addCase(signupUser.rejected, (state, action) => {
				state.status = 'failed'
				state.error = (action.payload) || 'Signup Failed'
			})
	},
})

export const { logout } = authSlice.actions
// ONLY EXPORTING ONCE HERE:
export { loginUser, signupUser }; 
export default authSlice.reducer
