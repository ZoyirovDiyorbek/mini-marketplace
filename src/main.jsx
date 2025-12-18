import React from 'react';
import { createRoot } from 'react-dom/client';
import CartApp from './CartApp.jsx';

const mount = document.getElementById('cart-root');
createRoot(mount).render(<CartApp />);
