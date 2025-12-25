import { useState } from 'react';
import { login } from '../api/authService';

export default function Login({ onLogin }) {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const submit = async () => {
        const res = await login(email, password);
        localStorage.setItem('token', res.data.token);
        localStorage.setItem('role', res.data.role);
        onLogin();
    };

    return (
        <div className="card">
            <h2>AlmaLab — Вход</h2>
            <input placeholder="Email" onChange={e => setEmail(e.target.value)} />
            <input type="password" placeholder="Пароль"
                   onChange={e => setPassword(e.target.value)} />
            <button onClick={submit}>Войти</button>
        </div>
    );
}
