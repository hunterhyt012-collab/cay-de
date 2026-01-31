import React, { useEffect, useState } from 'react';
import RatingList from './RatingList';

interface Flashcard {
    id: number;
    title: string;
    content: string;
    tags?: string;
}

const FlashcardList: React.FC = () => {
    const [flashcards, setFlashcards] = useState<Flashcard[]>([]);

    useEffect(() => {
        fetch('/api/flashcards')
            .then(res => res.json())
            .then(data => setFlashcards(data));
    }, []);

    return (
        <div>
            <h3>Flashcard cá nhân</h3>
            <ul>
                {flashcards.map(card => (
                    <li key={card.id} style={{ marginBottom: 8, padding: 8, border: '1px solid #e5e7eb', borderRadius: 8 }}>
                        <strong>{card.title}</strong>
                        <div>{card.content}</div>
                        {card.tags && <small>Tags: {card.tags}</small>}
                        <RatingList flashcardId={card.id} />
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default FlashcardList;
