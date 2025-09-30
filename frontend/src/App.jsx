import { Link, Route, Routes, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { useState } from 'react';
import { loginUser, signupUser, logout } from './features/auth/authSlice';
import './App.css'; 

// --- LAYOUT ---
function Layout({ children }) {
    const { user } = useSelector(state => state.auth); // Read user state
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const handleLogout = (e) => {
        e.preventDefault();
        dispatch(logout());
        navigate('/login');
    }

    return (
        <div className="container">
            <nav>
                <ul>
                    <li><strong>Tutor Booking</strong></li>
                </ul>
                <ul>
                    <li><Link to="/">Home</Link></li>
                    <li><Link to="/tutors">Tutors</Link></li>
                    {/* Show My Bookings only if user is logged in */}
                    {user && <li><Link to="/bookings">My Bookings</Link></li>}
                    
                    {/* Toggle Auth Links based on user state */}
                    {!user ? (
                        <>
                            <li><Link to="/login">Login</Link></li>
                            <li><Link to="/signup">Signup</Link></li>
                        </>
                    ) : (
                        <li><a href="#" role="button" onClick={handleLogout}>Logout ({user.name})</a></li>
                    )}
                </ul>
            </nav>
            <main>{children}</main>
        </div>
    )
}

// --- PAGES ---

function HomePage() {
    return (
        <section>
            <h2>Welcome</h2>
            <p>Browse tutors and book sessions easily.</p>
            <Link to="/tutors" role="button">Find Tutors</Link>
        </section>
    )
}

function TutorsPage() {
    // We will add fetching logic here later
    return (
        <section>
            <h2>Tutors</h2>
            <p>Coming soon: search and filter tutors.</p>
        </section>
    )
}

function TutorDetailPage() {
    return <h2>Tutor Detail</h2>
}

function BookingsPage() {
    // This will become a protected route later
    return (
        <section>
            <h2>My Bookings</h2>
            <p>Your upcoming and past bookings will appear here.</p>
        </section>
    )
}

function LoginPage() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { status, error } = useSelector(state => state.auth);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (status === 'loading') return;
        
        dispatch(loginUser({ email, password }))
            .unwrap()
            .then(() => {
                // Navigate to home on successful login
                navigate('/');
            })
            .catch(() => {
                // Error handled by Redux state
            });
    }

    return (
        <section>
            <h2>Login</h2>
            {status === 'loading' && <p aria-busy="true">Logging in...</p>}
            {status === 'failed' && <p style={{ color: 'red' }}>Error: {error}</p>}
            <form onSubmit={handleSubmit}>
                <input 
                    type="email" 
                    placeholder="Email" 
                    required 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />
                <input 
                    type="password" 
                    placeholder="Password" 
                    required 
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />
                <button type="submit" disabled={status === 'loading'}>Login</button>
            </form>
        </section>
    )
}

function SignupPage() {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { status, error } = useSelector(state => state.auth);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (status === 'loading') return;
        
        dispatch(signupUser({ name, email, password, role: 'student' }))
            .unwrap()
            .then(() => {
                // Using console.log instead of alert here is a good practice, 
                // but we keep alert for instant feedback.
                // eslint-disable-next-line no-alert
                alert('Signup successful! Please log in.');
                navigate('/login');
            })
            .catch(() => {
                // Error will be displayed below
            });
    }

    return (
        <section>
            <h2>Signup</h2>
            {status === 'loading' && <p aria-busy="true">Creating account...</p>}
            {status === 'failed' && <p style={{ color: 'red' }}>Error: {error}</p>}
            <form onSubmit={handleSubmit}>
                <input 
                    type="text" 
                    placeholder="Name" 
                    required 
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />
                <input 
                    type="email" 
                    placeholder="Email" 
                    required 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />
                <input 
                    type="password" 
                    placeholder="Password" 
                    required 
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />
                <button type="submit" disabled={status === 'loading'}>Create account</button>
            </form>
        </section>
    )
}

function NotFoundPage() {
    return <h2>404 Not Found</h2>
}


// --- MAIN APP COMPONENT ---
export default function App() {
    return (
        <Layout>
            <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/tutors" element={<TutorsPage />} />
                <Route path="/tutors/:id" element={<TutorDetailPage />} />
                <Route path="/bookings" element={<BookingsPage />} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/signup" element={<SignupPage />} />
                <Route path="*" element={<NotFoundPage />} />
            </Routes>
        </Layout>
    )
}
