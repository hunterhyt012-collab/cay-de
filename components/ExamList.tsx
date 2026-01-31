import React, { useEffect, useState } from 'react';

interface Exam {
    id: number;
    title: string;
    questions: any[];
}
import RatingList from './RatingList';

const ExamList: React.FC = () => {
    const [exams, setExams] = useState<Exam[]>([]);

    useEffect(() => {
        fetch('/api/exams')
            .then(res => res.json())
            .then(data => setExams(data));
    }, []);

    return (
        <div style={{ marginTop: 24 }}>
            <h3>Đề thi của tôi</h3>
            <ul>
                {exams.map(exam => (
                    <li key={exam.id} style={{ marginBottom: 8, padding: 8, border: '1px solid #e5e7eb', borderRadius: 8 }}>
                        <strong>{exam.title}</strong>
                        <div>{exam.questions.length} câu hỏi</div>
                        <RatingList examId={exam.id} />
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default ExamList;
