import api from './axios';

export const adminDocs = () =>
    api.get('/admin/documents');

export const signByAdmin = (id) =>
    api.post(`/admin/documents/${id}/sign`);

export const signBySuperAdmin = (id) =>
    api.post(`/super/documents/${id}/sign`);
