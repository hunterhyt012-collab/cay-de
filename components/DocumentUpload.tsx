import React, { useState } from 'react';

const DocumentUpload: React.FC = () => {
    const [file, setFile] = useState<File | null>(null);
    const [title, setTitle] = useState('');
    const [type, setType] = useState('PDF');
    const [message, setMessage] = useState('');

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setFile(e.target.files[0]);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!file || !title) {
            setMessage('Vui lòng nhập tiêu đề và chọn file.');
            return;
        }
        const formData = new FormData();
        formData.append('file', file);
        formData.append('title', title);
        formData.append('type', type);
        try {
            const res = await fetch('/api/documents', {
                method: 'POST',
                body: formData,
            });
            if (res.ok) {
                setMessage('Tải lên thành công!');
                setFile(null);
                setTitle('');
            } else {
                setMessage('Tải lên thất bại!');
            }
        } catch {
            setMessage('Lỗi kết nối server!');
        }
    };

    return (
        <form onSubmit={handleSubmit} style={{ marginTop: 32, padding: 16, border: '1px solid #e5e7eb', borderRadius: 8 }}>
            <h3>Upload tài liệu (PDF/DOCX)</h3>
            <input type="text" placeholder="Tiêu đề" value={title} onChange={e => setTitle(e.target.value)} style={{ marginBottom: 8, width: '100%' }} />
            <select value={type} onChange={e => setType(e.target.value)} style={{ marginBottom: 8, width: '100%' }}>
                <option value="PDF">PDF</option>
                <option value="DOCX">DOCX</option>
            </select>
            <input type="file" accept=".pdf,.docx" onChange={handleFileChange} style={{ marginBottom: 8 }} />
            <button type="submit" style={{ padding: 8, background: '#4f46e5', color: '#fff', borderRadius: 8 }}>Tải lên</button>
            {message && <div style={{ marginTop: 8, color: 'green' }}>{message}</div>}
        </form>
    );
};

export default DocumentUpload;
