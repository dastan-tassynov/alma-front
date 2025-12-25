import { useState } from 'react';
import { uploadDoc } from '../api/documentService';

export default function Upload() {
    const [file, setFile] = useState(null);

    const submit = async () => {
        await uploadDoc(file);
        alert('Загружено');
    };

    return (
        <div>
            <h2>Загрузка DOCX</h2>
            <input type="file" accept=".docx"
                   onChange={e => setFile(e.target.files[0])} />
            <button onClick={submit}>Загрузить</button>
        </div>
    );






}
