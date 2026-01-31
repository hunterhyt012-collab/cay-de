import React, { useEffect, useState } from 'react';

interface Rating {
    id: number;
    userId: number;
    flashcardId?: number;
    examId?: number;
    rating: number;
}

const RatingList: React.FC<{ flashcardId?: number; examId?: number }> = ({ flashcardId, examId }) => {
    const [ratings, setRatings] = useState<Rating[]>([]);

    useEffect(() => {
        let url = '/api/ratings';
        if (flashcardId) url += `?flashcardId=${flashcardId}`;
        if (examId) url += `?examId=${examId}`;
        fetch(url)
            .then(res => res.json())
            .then(data => setRatings(data));
    }, [flashcardId, examId]);

    if (!ratings.length) return <div>Chưa có đánh giá nào.</div>;

    const avg = (ratings.reduce((sum, r) => sum + r.rating, 0) / ratings.length).toFixed(1);

    return (
        <div style={{ marginTop: 8 }}>
            <strong>Đánh giá: {avg} / 5</strong> ({ratings.length} lượt)
        </div>
    );
};

export default RatingList;
