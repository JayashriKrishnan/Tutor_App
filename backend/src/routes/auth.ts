import { Router, Request } from 'express';
import * as crypto from 'crypto';
import jwt from 'jsonwebtoken';
import { User } from '../models/User';

const router = Router();

// Define a simple type for the request body to satisfy TypeScript's strict checks
interface AuthBody {
    name?: string;
    email?: string;
    password?: string;
    role?: 'student' | 'tutor' | 'admin';
}

// --- Crypto Hash/Compare Helper Functions ---
// Hashing the password using PBKDF2 (Node.js native)
const hashPassword = (password: string): Promise<string> => {
    // Generate a unique salt for each user
    const salt = crypto.randomBytes(16).toString('hex');
    return new Promise((resolve, reject) => {
        // FIX: Using Buffer.from() satisfies the BinaryLike type required by crypto.pbkdf2
        crypto.pbkdf2(Buffer.from(password, 'utf8'), salt, 1000, 64, 'sha512', (err, derivedKey) => {
            if (err) return reject(err);
            // Store the salt and the hash separated by a colon (e.g., "salt:key")
            resolve(salt + ":" + derivedKey.toString('hex'));
        });
    });
};

// Comparing the user-provided password with the stored hash
const comparePassword = (password: string, hashedPassword: string): Promise<boolean> => {
    return new Promise((resolve, reject) => {
        const parts = hashedPassword.split(':');
        
        // Defensive check to ensure the hash is in the correct "salt:key" format
        if (parts.length !== 2) {
            return resolve(false); 
        }

        const [salt, key] = parts;
        
        // FIX: Using Buffer.from() for comparison
        crypto.pbkdf2(Buffer.from(password, 'utf8'), salt, 1000, 64, 'sha512', (err, derivedKey) => {
            if (err) return reject(err);
            
            // Compare the resulting hash (derivedKey) with the stored hash (key)
            resolve(key === derivedKey.toString('hex'));
        });
    });
};
// ---------------------------------------------


router.post('/signup', async (req: Request<{}, {}, AuthBody>, res) => {
	try {
		const { name, email, password, role } = req.body;
		
		// 1. Basic Validation 
		if (!name || !email || !password) return res.status(400).json({ message: 'Missing fields' });
		
		// 2. Check for Existing User
		const exists = await User.findOne({ email });
		if (exists) return res.status(409).json({ message: 'Email already in use' });
		
		// 3. Hash Password 
		const passwordHash = await hashPassword(password);
		
		// 4. Create User in MongoDB
		const user = await User.create({ name, email, passwordHash, role: role || 'student' });
		
		// 5. Success Response
		return res.status(201).json({ id: user._id, name: user.name, email: user.email, role: user.role });
	} catch (e) {
        console.error('Signup error:', e);
        
        // Handle MongoDB unique index error code 11000 specifically
        if ((e as any)?.code === 11000) {
            return res.status(409).json({ message: 'Email already in use' });
        }
        
        return res.status(500).json({ message: 'Signup failed' });
	}
});

router.post('/login', async (req: Request<{}, {}, AuthBody>, res) => {
	try {
		const { email, password } = req.body;
		
		// Validate fields before proceeding 
		if (!email || !password) return res.status(400).json({ message: 'Missing fields' });

		// 1. Find User by Email
		const user = await User.findOne({ email });
		if (!user) return res.status(401).json({ message: 'Invalid credentials' });
		
		// 2. Compare Password 
		const ok = await comparePassword(password, user.passwordHash);
		
		if (!ok) return res.status(401).json({ message: 'Invalid credentials' });
		
		// 3. Generate JWT Token
		const token = jwt.sign({ sub: user._id, role: user.role }, process.env.JWT_SECRET || 'dev', { expiresIn: '7d' });
		
		// 4. Success Response
		return res.json({ token, user: { id: user._id, name: user.name, email: user.email, role: user.role } });
	} catch (e) {
        console.error('Login error:', e);
		return res.status(500).json({ message: 'Login failed' });
	}
});

export default router;