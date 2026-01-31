import React, { useEffect, useState } from 'react';

interface Notification {
    id: number;
    userId: number;
    message: string;
    isRead: boolean;
}

const NotificationList: React.FC = () => {
    const [notifications, setNotifications] = useState<Notification[]>([]);

    useEffect(() => {
        fetch('/api/notifications')
            .then(res => res.json())
            .then(data => setNotifications(data));
    }, []);

    return (
        <div style={{ marginTop: 24 }}>
            <h3>Thông báo nhắc nhở</h3>
            <ul>
                {notifications.map(n => (
                    <li key={n.id} style={{ marginBottom: 8, padding: 8, border: '1px solid #e5e7eb', borderRadius: 8, background: n.isRead ? '#f3f4f6' : '#fff' }}>
                        {n.message}
                        {!n.isRead && <span style={{ color: 'red', marginLeft: 8 }}>Mới</span>}
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default NotificationList;
