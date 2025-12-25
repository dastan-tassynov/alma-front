import { useEffect, useState } from 'react';
import axios from 'axios';

export default function Verify() {
    const [data, setData] = useState(null);
    const id = new URLSearchParams(window.location.search).get('id');

    useEffect(() => {
        axios.get(`http://localhost:8080/api/verify/${id}`)
            .then(r => setData(r.data));
    }, [id]);

    if (!data) return null;

    return (
        <div>
            <h2>{data.documentName}</h2>
            <ul>
                {data.signatures.map((s, i) => (
                    <li key={i}>
                        {s.fullName} — {s.role} — {s.status}
                    </li>
                ))}
            </ul>
        </div>
    );
}
