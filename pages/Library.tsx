import React, { useState } from 'react';
import { QuizSet } from '../types';
import { MagnifyingGlassIcon, FunnelIcon } from '@heroicons/react/24/outline';

interface LibraryProps {
  quizSets: QuizSet[];
  onStartQuiz: (quiz: QuizSet) => void;
}

const Library: React.FC<LibraryProps> = ({ quizSets, onStartQuiz }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterSubject, setFilterSubject] = useState<string>('All');

  const filtered = quizSets.filter(q => {
     const matchesSearch = q.title.toLowerCase().includes(searchTerm.toLowerCase()) || q.author.toLowerCase().includes(searchTerm.toLowerCase());
     const matchesFilter = filterSubject === 'All' || q.subject === filterSubject;
     return matchesSearch && matchesFilter;
  });

  const subjects = ['All', ...Array.from(new Set(quizSets.map(q => q.subject)))];

  return (
    <div>
       {/* Search & Filter Bar */}
       <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="flex-1 relative">
             <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
             <input 
               type="text" 
               placeholder="Tìm kiếm đề thi, tác giả..." 
               className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
               value={searchTerm}
               onChange={(e) => setSearchTerm(e.target.value)}
             />
          </div>
          <div className="flex items-center space-x-2 overflow-x-auto pb-2 md:pb-0">
             <FunnelIcon className="h-5 w-5 text-gray-500 flex-shrink-0" />
             {subjects.map(s => (
                <button 
                  key={s}
                  onClick={() => setFilterSubject(s)}
                  className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                     filterSubject === s 
                     ? 'bg-gray-800 text-white' 
                     : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'
                  }`}
                >
                   {s === 'All' ? 'Tất cả' : s}
                </button>
             ))}
          </div>
       </div>

       {/* Grid */}
       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map(quiz => (
             <div key={quiz.id} className="bg-white rounded-xl border border-gray-100 p-5 shadow-sm hover:shadow-md transition-all flex flex-col h-full">
                <div className="flex justify-between items-start mb-3">
                   <span className="bg-blue-50 text-blue-600 text-xs font-bold px-2 py-1 rounded">{quiz.subject}</span>
                   <span className="text-xs text-gray-400">{new Date().toLocaleDateString()}</span>
                </div>
                <h3 className="font-bold text-gray-800 text-lg mb-2 line-clamp-2">{quiz.title}</h3>
                <p className="text-sm text-gray-500 mb-4 flex-1 line-clamp-3">{quiz.description}</p>
                
                <div className="flex items-center justify-between pt-4 border-t border-gray-50 mt-auto">
                   <div className="flex items-center space-x-2">
                      <div className="h-6 w-6 rounded-full bg-gray-200 flex items-center justify-center text-[10px] font-bold text-gray-600">
                         {quiz.author.substring(0, 2).toUpperCase()}
                      </div>
                      <span className="text-xs text-gray-500 truncate max-w-[80px]">{quiz.author}</span>
                   </div>
                   <button 
                     onClick={() => onStartQuiz(quiz)}
                     className="text-sm font-bold text-primary hover:text-indigo-800"
                   >
                      Làm bài ngay →
                   </button>
                </div>
             </div>
          ))}
          
          {filtered.length === 0 && (
             <div className="col-span-full text-center py-12">
                <p className="text-gray-500 text-lg">Không tìm thấy nội dung phù hợp 😔</p>
                <button onClick={() => {setSearchTerm(''); setFilterSubject('All')}} className="text-primary mt-2 font-medium">Xóa bộ lọc</button>
             </div>
          )}
       </div>
    </div>
  );
};

export default Library;
