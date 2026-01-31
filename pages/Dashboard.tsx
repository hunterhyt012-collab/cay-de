import React, { useState } from 'react';
import FlashcardList from '../components/FlashcardList';
import ExamList from '../components/ExamList';
import DocumentList from '../components/DocumentList';
import DocumentUpload from '../components/DocumentUpload';
import PracticeQuiz from '../components/PracticeQuiz';
import ProgressChart from '../components/ProgressChart';
import NotificationList from '../components/NotificationList';
import GroupList from '../components/GroupList';
import { QuizSet, ViewState } from '../types';
import { ClockIcon, StarIcon, ArrowRightIcon } from '@heroicons/react/24/solid';

interface DashboardProps {
  quizSets: QuizSet[];
  onStartQuiz: (quiz: QuizSet) => void;
  setView: (view: ViewState) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ quizSets, onStartQuiz, setView }) => {
  const [showGuide, setShowGuide] = useState(false);
  // Spaced repetition logic mock: Filter quizzes reviewed > 3 days ago or never
  const dueForReview = quizSets.filter(q => !q.lastReviewDate || new Date(q.lastReviewDate).getDate() < new Date().getDate() - 3).slice(0, 2);
  const popular = quizSets.filter(q => q.rating > 4.5).slice(0, 3);

  return (
    <div className="space-y-8">

      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl p-6 text-white shadow-lg">
          <h3 className="font-bold text-lg mb-1">Mục tiêu tuần này</h3>
          <div className="flex items-end space-x-2">
            <span className="text-4xl font-bold">12/20</span>
            <span className="text-indigo-200 mb-1">đề đã làm</span>
          </div>
          <div className="w-full bg-black/20 h-2 rounded-full mt-4">
            <div className="bg-white h-2 rounded-full" style={{ width: '60%' }}></div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex flex-col justify-between">
          <div>
            <h3 className="font-bold text-gray-700">Điểm trung bình</h3>
            <p className="text-sm text-gray-400">Trên tất cả các môn</p>
          </div>
          <p className="text-4xl font-bold text-green-500 mt-2">8.5</p>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex flex-col justify-between group cursor-pointer hover:border-primary transition-colors" onClick={() => setView(ViewState.CREATE)}>
          <div>
            <h3 className="font-bold text-gray-700">Tạo nhanh</h3>
            <p className="text-sm text-gray-400">Tải lên tài liệu hoặc dùng AI</p>
          </div>
          <div className="mt-4 flex justify-end">
            <div className="h-10 w-10 bg-indigo-50 rounded-full flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
              <ArrowRightIcon className="h-5 w-5" />
            </div>
          </div>
        </div>
      </div>

      {/* Due for Review Section (Spaced Repetition) */}
      <section>
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-bold text-gray-800 flex items-center">
            <ClockIcon className="h-6 w-6 text-orange-500 mr-2" />
            Cần ôn tập ngay
          </h3>
          <span className="text-xs font-semibold bg-orange-100 text-orange-600 px-3 py-1 rounded-full">Spaced Repetition</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {dueForReview.map(quiz => (
            <div key={quiz.id} className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
              <span className="text-xs font-bold text-indigo-600 bg-indigo-50 px-2 py-1 rounded mb-2 inline-block">{quiz.subject}</span>
              <h4 className="font-bold text-lg text-gray-800 mb-2 truncate">{quiz.title}</h4>
              <p className="text-sm text-gray-500 mb-4 line-clamp-2">{quiz.description}</p>
              <div className="flex justify-between items-center">
                <span className="text-xs text-gray-400">{quiz.questions.length} câu hỏi</span>
                <button
                  onClick={() => onStartQuiz(quiz)}
                  className="bg-primary text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-indigo-700 transition-colors"
                >
                  Ôn ngay
                </button>
              </div>
            </div>
          ))}
          {dueForReview.length === 0 && (
            <div className="col-span-full py-8 text-center bg-white rounded-xl border border-dashed border-gray-300">
              <p className="text-gray-500">Bạn đã hoàn thành các bài ôn tập hôm nay! 🎉</p>
            </div>
          )}
        </div>
      </section>

      {/* Popular Library Content */}
      <section>
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-bold text-gray-800">Thư viện nổi bật</h3>
          <button onClick={() => setView(ViewState.LIBRARY)} className="text-sm text-primary font-medium hover:underline">Xem tất cả</button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {popular.map(quiz => (
            <div key={quiz.id} className="bg-white rounded-xl border border-gray-100 p-4 flex flex-col h-full shadow-sm hover:-translate-y-1 transition-transform">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center space-x-1 text-yellow-400">
                  <StarIcon className="h-4 w-4" />
                  <span className="text-sm font-bold text-gray-700">{quiz.rating}</span>
                </div>
                <span className="text-xs text-gray-400">{quiz.attempts} lượt thi</span>
              </div>
              <h4 className="font-bold text-gray-800 flex-1">{quiz.title}</h4>
              <div className="mt-4 pt-4 border-t border-gray-50 flex items-center justify-between">
                <span className="text-xs text-gray-500">Tác giả: {quiz.author}</span>
                <button onClick={() => onStartQuiz(quiz)} className="text-primary text-sm font-bold">Chi tiết</button>
              </div>
            </div>
          ))}
        </div>
      </section>
      <FlashcardList />
      <ExamList />
      <DocumentList />
      <DocumentUpload />
      <PracticeQuiz />
      <ProgressChart />
      <NotificationList />
      <GroupList />
      <button style={{
        position: 'fixed', right: 24, bottom: 24, zIndex: 10, background: '#4f46e5', color: '#fff', borderRadius: '50%', width: 56, height: 56, fontSize: 28, boxShadow: '0 2px 8px #6366f1'
      }} onClick={() => setShowGuide(true)}>
        ?
      </button>
      {showGuide && (
        <div style={{
          position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', background: 'rgba(0,0,0,0.3)', zIndex: 20, display: 'flex', alignItems: 'center', justifyContent: 'center'
        }}>
          <div style={{ background: '#fff', padding: 32, borderRadius: 16, maxWidth: 400, textAlign: 'center', boxShadow: '0 2px 16px #6366f1' }}>
            <h3>Hướng dẫn sử dụng</h3>
            <ul style={{ textAlign: 'left', margin: '16px 0' }}>
              <li>• Tạo flashcard, đề thi hoặc upload tài liệu để bắt đầu ôn tập.</li>
              <li>• Luyện tập đề thi với timer và chấm điểm tự động.</li>
              <li>• Theo dõi tiến độ học tập qua biểu đồ và thống kê.</li>
              <li>• Chia sẻ nội dung với nhóm hoặc cộng đồng.</li>
            </ul>
            <button style={{ marginTop: 16, padding: 8, background: '#4f46e5', color: '#fff', borderRadius: 8 }} onClick={() => setShowGuide(false)}>Đã hiểu</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
