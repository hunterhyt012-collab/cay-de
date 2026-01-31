import React, { useEffect, useState } from 'react';

interface Group {
    id: number;
    name: string;
    ownerId: number;
}

const GroupList: React.FC = () => {
    const [groups, setGroups] = useState<Group[]>([]);

    useEffect(() => {
        fetch('/api/groups')
            .then(res => res.json())
            .then(data => setGroups(data));
    }, []);

    return (
        <div style={{ marginTop: 24 }}>
            <h3>Nhóm chia sẻ</h3>
            <ul>
                {groups.map(g => (
                    <li key={g.id} style={{ marginBottom: 8, padding: 8, border: '1px solid #e5e7eb', borderRadius: 8 }}>
                        <strong>{g.name}</strong> (Chủ nhóm: {g.ownerId})
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default GroupList;
