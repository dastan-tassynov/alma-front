import { useState } from 'react';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Upload from './pages/Upload';
import Admin from './pages/Admin';
import Verify from './pages/Verify';

export default function App() {
  const [auth, setAuth] = useState(!!localStorage.getItem('token'));

  if (!auth) return <Login onLogin={() => setAuth(true)} />;

  return (
      <div>
        <Dashboard />
        <Upload />
        <Admin />
      </div>
  );
}
