import { useEffect, useState } from 'react';
import { myDocuments } from '../api/documentService';

export default function Dashboard() {
    const [docs, setDocs] = useState([]);

    useEffect(() => {
        myDocuments().then(r => setDocs(r.data));
    }, []);

    return (
        <div>
            <h2>Мои документы</h2>
            <ul>
                {docs.map(d => (
                    <li key={d.id}>{d.name} — {d.status}</li>
                ))}
            </ul>
        </div>
    );
}
