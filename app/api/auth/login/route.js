import { NextResponse } from 'next/server';
import jwt from 'jsonwebtoken';
import { users } from '@/lib/users';

const JWT_SECRET = process.env.JWT_SECRET;
const TOKEN_EXPIRY = '1h';

export async function POST(request) {
  try {
    const body = await request.json();
    const { username, password } = body;
    console.log('🔍 Login attempt:', { username, password }); // Debug log

    if (!username || !password) {
      return NextResponse.json(
        { error: 'Username and password are required' },
        { status: 400 }
      );
    }

    const user = users.find(
      (u) => u.username === username && u.password === password
    );

    if (!user) {
      console.log('❌ Invalid credentials for:', username); // Debug log
      return NextResponse.json(
        { error: 'Invalid username or password' },
        { status: 401 }
      );
    }

    const token = jwt.sign(
      { userId: user.id, username: user.username },
      JWT_SECRET,
      { expiresIn: TOKEN_EXPIRY }
    );

    console.log('✅ Login successful for:', username); // Debug log

    return NextResponse.json({
      message: 'Login successful',
      user: { id: user.id, username: user.username },
      token,
    });
  } catch (error) {
    console.error('Login error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}