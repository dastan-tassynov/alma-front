import api from './axios';

export const uploadDoc = (file) => {
    const form = new FormData();
    form.append('file', file);
    return api.post('/documents/upload', form);
};

export const myDocuments = () =>
    api.get('/documents');
