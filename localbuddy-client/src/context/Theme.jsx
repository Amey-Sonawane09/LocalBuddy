import React, { useEffect } from 'react';
import { useAuth } from './AuthContext.jsx';

export default function ThemeManager({ children }) {
  const { role } = useAuth();

  useEffect(() => {
    const cls = document.body.classList;
    cls.remove('theme-customer', 'theme-provider', 'theme-admin');
    if (role === 'CUSTOMER') cls.add('theme-customer');
    else if (role === 'SERVICE_PROVIDER') cls.add('theme-provider');
    else if (role === 'ADMIN') cls.add('theme-admin');
  }, [role]);

  return children;
}


