import { useEffect, useState } from 'react';
import { adminDocs, signByAdmin, signBySuperAdmin } from '../api/adminService';

export default function Admin() {
    const [docs, setDocs] = useState([]);
    const role = localStorage.getItem('role');

    useEffect(() => {
        adminDocs().then(r => setDocs(r.data));
    }, []);

    const sign = (id) => {
        role === 'ADMIN'
            ? signByAdmin(id)
            : signBySuperAdmin(id);
    };

    return (
        <div>
            <h2>Проверка документов</h2>
            {docs.map(d => (
                <div key={d.id}>
                    {d.name}
                    <button onClick={() => sign(d.id)}>Подписать</button>
                </div>
            ))}
        </div>
    );
}
