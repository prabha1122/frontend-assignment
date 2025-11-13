'use client';

import { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useRouter } from 'next/navigation';
import { logout, selectCurrentToken } from '@/lib/redux/slices/authSlice';
import { isTokenExpired } from '@/lib/utils/tokenManager';

export const useAuth = () => {
  const dispatch = useDispatch();
  const router = useRouter();
  const token = useSelector(selectCurrentToken);

  useEffect(() => {
    if (!token || isTokenExpired(token)) {
      dispatch(logout());
      router.push('/?message=Session expired. Please login again.');
    }
  }, [token, dispatch, router]);

  return { token };
};