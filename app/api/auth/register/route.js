import { NextResponse } from 'next/server';
import jwt from 'jsonwebtoken';
import { users } from '@/lib/users';

const JWT_SECRET = process.env.JWT_SECRET;
const TOKEN_EXPIRY = '1h';

export async function POST(request) {
  try {
    const body = await request.json();
    const { username, password } = body;
    console.log('🔍 Register attempt:', { username, password }); // Debug log

    if (!username || !password) {
      return NextResponse.json(
        { error: 'Username and password are required' },
        { status: 400 }
      );
    }

    const existingUser = users.find((u) => u.username === username);
    if (existingUser) {
      console.log('❌ User already exists:', username); // Debug log
      return NextResponse.json(
        { error: 'User already exists' },
        { status: 400 }
      );
    }

    const newUser = { id: Date.now().toString(), username, password };
    users.push(newUser);
    console.log('✅ User created:', newUser); // Debug log

    const token = jwt.sign(
      { userId: newUser.id, username: newUser.username },
      JWT_SECRET,
      { expiresIn: TOKEN_EXPIRY }
    );

    return NextResponse.json(
      {
        message: 'Registration successful',
        user: { id: newUser.id, username: newUser.username },
        token,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Registration error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}