import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Legend } from 'recharts';

const mockData = [
  { name: 'Tuần 1', math: 6.5, physics: 5.0, english: 7.0 },
  { name: 'Tuần 2', math: 7.0, physics: 6.0, english: 7.2 },
  { name: 'Tuần 3', math: 7.5, physics: 6.5, english: 7.5 },
  { name: 'Tuần 4', math: 8.0, physics: 7.5, english: 8.0 },
];

const activityData = [
  { name: 'T2', hours: 2 },
  { name: 'T3', hours: 1.5 },
  { name: 'T4', hours: 3 },
  { name: 'T5', hours: 0 },
  { name: 'T6', hours: 4 },
  { name: 'T7', hours: 5 },
  { name: 'CN', hours: 2 },
];

const Progress: React.FC = () => {
  return (
    <div className="space-y-8">
       {/* Summary Stats */}
       <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
              { label: 'Tổng giờ học', value: '34.5h', color: 'text-blue-600' },
              { label: 'Đề đã làm', value: '42', color: 'text-green-600' },
              { label: 'Độ chính xác', value: '78%', color: 'text-purple-600' },
              { label: 'Số từ vựng', value: '150', color: 'text-orange-600' },
          ].map((stat, idx) => (
              <div key={idx} className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 text-center">
                  <p className="text-gray-500 text-sm mb-1">{stat.label}</p>
                  <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
              </div>
          ))}
       </div>

       <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Score Improvement Chart */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
             <h3 className="font-bold text-gray-800 mb-6">Sự tiến bộ theo môn</h3>
             <div className="h-72">
                <ResponsiveContainer width="100%" height="100%">
                   <LineChart data={mockData}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                      <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#9ca3af', fontSize: 12}} />
                      <YAxis domain={[0, 10]} axisLine={false} tickLine={false} tick={{fill: '#9ca3af', fontSize: 12}} />
                      <Tooltip contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}} />
                      <Legend />
                      <Line type="monotone" dataKey="math" name="Toán" stroke="#4f46e5" strokeWidth={3} dot={{r: 4}} activeDot={{r: 6}} />
                      <Line type="monotone" dataKey="physics" name="Lý" stroke="#10b981" strokeWidth={3} dot={{r: 4}} />
                      <Line type="monotone" dataKey="english" name="Anh" stroke="#f59e0b" strokeWidth={3} dot={{r: 4}} />
                   </LineChart>
                </ResponsiveContainer>
             </div>
          </div>

          {/* Activity Chart */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
             <h3 className="font-bold text-gray-800 mb-6">Thời gian học tập (Giờ)</h3>
             <div className="h-72">
                <ResponsiveContainer width="100%" height="100%">
                   <BarChart data={activityData}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                      <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#9ca3af', fontSize: 12}} />
                      <YAxis axisLine={false} tickLine={false} tick={{fill: '#9ca3af', fontSize: 12}} />
                      <Tooltip cursor={{fill: '#f3f4f6'}} contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}} />
                      <Bar dataKey="hours" name="Giờ" fill="#6366f1" radius={[4, 4, 0, 0]} barSize={30} />
                   </BarChart>
                </ResponsiveContainer>
             </div>
          </div>
       </div>
    </div>
  );
};

export default Progress;
