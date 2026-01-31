import React, { useState } from 'react';

interface Question {
    id: number;
    text: string;
    options: string[];
    answer: number;
}

const sampleQuestions: Question[] = [
    { id: 1, text: '2 + 2 = ?', options: ['3', '4', '5'], answer: 1 },
    { id: 2, text: 'Thủ đô Việt Nam?', options: ['Hà Nội', 'TP.HCM', 'Đà Nẵng'], answer: 0 },
];

const PracticeQuiz: React.FC = () => {
    const [current, setCurrent] = useState(0);
    const [selected, setSelected] = useState<number | null>(null);
    const [score, setScore] = useState(0);
    const [finished, setFinished] = useState(false);

    const handleOption = (idx: number) => {
        setSelected(idx);
    };

    const handleNext = () => {
        if (selected === sampleQuestions[current].answer) {
            setScore(score + 1);
        }
        setSelected(null);
        if (current < sampleQuestions.length - 1) {
            setCurrent(current + 1);
        } else {
            setFinished(true);
        }
    };

    if (finished) {
        return (
            <div style={{ marginTop: 32, padding: 16, border: '1px solid #e5e7eb', borderRadius: 8 }}>
                <h3>Kết quả luyện tập</h3>
                <p>Điểm số: {score} / {sampleQuestions.length}</p>
                <button onClick={() => { setCurrent(0); setScore(0); setFinished(false); }} style={{ padding: 8, background: '#4f46e5', color: '#fff', borderRadius: 8 }}>Làm lại</button>
            </div>
        );
    }

    const q = sampleQuestions[current];
    return (
        <div style={{ marginTop: 32, padding: 16, border: '1px solid #e5e7eb', borderRadius: 8 }}>
            <h3>Luyện tập đề thi</h3>
            <div>{q.text}</div>
            <ul style={{ listStyle: 'none', padding: 0 }}>
                {q.options.map((opt, idx) => (
                    <li key={idx}>
                        <label>
                            <input type="radio" name="option" checked={selected === idx} onChange={() => handleOption(idx)} /> {opt}
                        </label>
                    </li>
                ))}
            </ul>
            <button onClick={handleNext} disabled={selected === null} style={{ padding: 8, background: '#4f46e5', color: '#fff', borderRadius: 8 }}>Tiếp tục</button>
        </div>
    );
};

export default PracticeQuiz;
