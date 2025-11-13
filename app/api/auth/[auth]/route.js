import { NextResponse } from 'next/server';
import jwt from 'jsonwebtoken';

// In-memory storage (resets on server restart)
const users = [];

const JWT_SECRET = process.env.JWT_SECRET;
const TOKEN_EXPIRY = '1h'; // Token expires in 1 hour

export async function POST(request, { params }) {
  try {
    const { auth } = params;
    const body = await request.json();
    const { username, password } = body;

    if (!username || !password) {
      return NextResponse.json(
        { error: 'Username and password are required' },
        { status: 400 }
      );
    }

    if (auth === 'register') {
      // Check if user exists
      const existingUser = users.find((u) => u.username === username);
      if (existingUser) {
        return NextResponse.json(
          { error: 'User already exists' },
          { status: 400 }
        );
      }

      // Create new user
      const newUser = { id: Date.now().toString(), username, password };
      users.push(newUser);

      // Generate token
      const token = jwt.sign(
        { userId: newUser.id, username: newUser.username },
        JWT_SECRET,
        { expiresIn: TOKEN_EXPIRY }
      );
//This is the class
      return NextResponse.json(
        {
          message: 'Registration successful',
          user: { id: newUser.id, username: newUser.username },
          token,
        },
        { status: 201 }
      );
    }

    if (auth === 'login') {
      // Find user
      const user = users.find(
        (u) => u.username === username && u.password === password
      );

      if (!user) {
        return NextResponse.json(
          { error: 'Invalid username or password' },
          { status: 401 }
        );
      }

      // Generate token
      const token = jwt.sign(
        { userId: user.id, username: user.username },
        JWT_SECRET,
        { expiresIn: TOKEN_EXPIRY }
      );

      return NextResponse.json({
        message: 'Login successful',
        user: { id: user.id, username: user.username },
        token,
      });
    }

    return NextResponse.json({ error: 'Invalid route' }, { status: 404 });
  } catch (error) {
    console.error('Auth error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}