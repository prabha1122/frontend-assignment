'use client';

import { useEffect, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useRouter } from 'next/navigation';
import { logout, selectCurrentToken } from '@/lib/redux/slices/authSlice';

export const useIdleTimer = (idleTime = 120000) => { // 2 minutes in ms
  const dispatch = useDispatch();
  const router = useRouter();
  const token = useSelector(selectCurrentToken);
  const idleTimeoutRef = useRef(null);

  const resetTimer = () => {
    if (idleTimeoutRef.current) {
      clearTimeout(idleTimeoutRef.current);
    }
    
    idleTimeoutRef.current = setTimeout(() => {
      if (token) {
        dispatch(logout());
        router.push('/?message=You%27ve%20been%20logged%20out%20due%20to%20inactivity.');
      }
    }, idleTime);
  };

  useEffect(() => {
    if (!token) return;

    const events = ['mousedown', 'mousemove', 'keypress', 'scroll', 'touchstart'];
    
    events.forEach(event => {
      window.addEventListener(event, resetTimer);
    });

    resetTimer();

    return () => {
      events.forEach(event => {
        window.removeEventListener(event, resetTimer);
      });
      if (idleTimeoutRef.current) {
        clearTimeout(idleTimeoutRef.current);
      }
    };
  }, [token, idleTime]);

  return { resetTimer };
};