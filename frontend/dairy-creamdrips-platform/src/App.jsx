import React from 'react';
import AppRoutes from './routes/AppRoutes';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function App() {
  return (
    <>
    
      <AppRoutes />
      {/* Global Notifications Handler */}
      
     {/* Purane ToastContainer ko is updated structure se replace karo */}
<ToastContainer 
  position="top-right"
  autoClose={3000}
  hideProgressBar={false}
  newestOnTop={false}
  closeOnClick
  rtl={false}
  pauseOnFocusLoss
  draggable
  pauseOnHover
  theme="inherit" /* 🔥 'inherit' likhne se ye automatic system theme (Light/Dark) ke sath dhal jayega */
/>
    </>
  );
}

export default App;