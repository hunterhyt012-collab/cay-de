import React from 'react';
import { Bar } from 'react-chartjs-2';

const data = {
    labels: ['Tuần 1', 'Tuần 2', 'Tuần 3', 'Tuần 4'],
    datasets: [
        {
            label: 'Số đề đã làm',
            backgroundColor: '#6366f1',
            borderColor: '#6366f1',
            borderWidth: 1,
            data: [5, 8, 12, 7],
        },
    ],
};

const options = {
    scales: {
        y: { beginAtZero: true }
    }
};

const ProgressChart: React.FC = () => (
    <div style={{ marginTop: 32, padding: 16, border: '1px solid #e5e7eb', borderRadius: 8 }}>
        <h3>Biểu đồ tiến bộ học tập</h3>
        <Bar data={data} options={options} />
    </div>
);

export default ProgressChart;
