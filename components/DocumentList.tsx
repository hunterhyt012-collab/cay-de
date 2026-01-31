import React, { useEffect, useState } from 'react';

interface Document {
    id: number;
    title: string;
    fileUrl: string;
    type: string;
}

const DocumentList: React.FC = () => {
    const [documents, setDocuments] = useState<Document[]>([]);

    useEffect(() => {
        fetch('/api/documents')
            .then(res => res.json())
            .then(data => setDocuments(data));
    }, []);

    return (
        <div style={{ marginTop: 24 }}>
            <h3>Tài liệu đã upload</h3>
            <ul>
                {documents.map(doc => (
                    <li key={doc.id} style={{ marginBottom: 8, padding: 8, border: '1px solid #e5e7eb', borderRadius: 8 }}>
                        <strong>{doc.title}</strong>
                        <div>{doc.type}</div>
                        <a href={doc.fileUrl} target="_blank" rel="noopener noreferrer">Xem tài liệu</a>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default DocumentList;
