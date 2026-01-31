import React, { useState } from 'react';
import { ViewState, User, QuizSet } from './types';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import Practice from './pages/Practice';
import Progress from './pages/Progress';
import Library from './pages/Library';
import { generateQuizFromTopic } from './services/geminiService';
import { SparklesIcon, DocumentArrowUpIcon } from '@heroicons/react/24/outline';

// Mock Data Initialization
const MOCK_USER: User = {
  id: 'u1',
  name: 'Minh Học Sinh',
  avatar: 'https://picsum.photos/200',
  streak: 12,
  xp: 1450
};

const MOCK_QUIZZES: QuizSet[] = [
  {
    id: 'q1',
    title: 'Ôn tập Hàm số Lũy thừa',
    subject: 'Toán 12',
    description: 'Tổng hợp 20 câu trắc nghiệm hay gặp trong đề thi THPT QG.',
    author: 'Thầy Ba',
    rating: 4.8,
    attempts: 1200,
    isPublic: true,
    questions: Array(5).fill(null).map((_, i) => ({
       id: `q1-${i}`,
       text: `Tập xác định của hàm số y = (x - 1)^-3 là gì? (Câu hỏi mẫu ${i+1})`,
       options: ["R \\ {1}", "(1; +∞)", "R", "(-∞; 1)"],
       correctAnswerIndex: 0
    })),
    lastReviewDate: new Date(Date.now() - 86400000 * 4).toISOString() // 4 days ago (needs review)
  },
  {
    id: 'q2',
    title: 'Từ vựng Unit 1: Home Life',
    subject: 'Tiếng Anh',
    description: 'Flashcard và bài tập từ vựng cơ bản.',
    author: 'Cô Lan Anh',
    rating: 4.5,
    attempts: 850,
    isPublic: true,
    questions: Array(5).fill(null).map((_, i) => ({
       id: `q2-${i}`,
       text: `Choose the word closest in meaning to 'Mischievous'. (Sample ${i+1})`,
       options: ["Obedient", "Naughty", "Happy", "Sad"],
       correctAnswerIndex: 1
    })),
    lastReviewDate: new Date().toISOString() // Just reviewed
  },
   {
    id: 'q3',
    title: 'Lịch sử Việt Nam 1945-1954',
    subject: 'Lịch sử',
    description: 'Chiến dịch biên giới thu đông và các sự kiện lớn.',
    author: 'Sử Quán',
    rating: 4.9,
    attempts: 300,
    isPublic: true,
    questions: Array(5).fill(null).map((_, i) => ({
       id: `q3-${i}`,
       text: `Chiến thắng nào đánh dấu sự sụp đổ hoàn toàn của chủ nghĩa thực dân cũ? (Sample ${i+1})`,
       options: ["Điện Biên Phủ", "Việt Bắc", "Biên Giới", "Đông Xuân"],
       correctAnswerIndex: 0
    }))
  }
];

const App: React.FC = () => {
  const [view, setView] = useState<ViewState>(ViewState.DASHBOARD);
  const [activeQuiz, setActiveQuiz] = useState<QuizSet | null>(null);
  const [quizzes, setQuizzes] = useState<QuizSet[]>(MOCK_QUIZZES);
  
  // Creation State
  const [creationTopic, setCreationTopic] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  const handleStartQuiz = (quiz: QuizSet) => {
    setActiveQuiz(quiz);
    setView(ViewState.PRACTICE);
  };

  const handleFinishQuiz = (score: number) => {
    // Logic to save progress would go here
    alert(`Bạn đã hoàn thành!`);
    setView(ViewState.DASHBOARD);
    setActiveQuiz(null);
  };

  const handleCreateQuiz = async () => {
    if (!creationTopic.trim()) return;
    setIsGenerating(true);
    
    // Simulate or call Real AI
    const questions = await generateQuizFromTopic(creationTopic, 5);
    
    const newQuiz: QuizSet = {
      id: `gen-${Date.now()}`,
      title: `Đề ôn: ${creationTopic}`,
      subject: 'Tổng hợp',
      description: 'Đề được tạo tự động bởi AI theo yêu cầu của bạn.',
      author: MOCK_USER.name,
      rating: 0,
      attempts: 0,
      isPublic: false,
      questions: questions,
      lastReviewDate: new Date().toISOString()
    };

    setQuizzes([newQuiz, ...quizzes]);
    setIsGenerating(false);
    setCreationTopic('');
    handleStartQuiz(newQuiz);
  };

  const renderContent = () => {
    switch (view) {
      case ViewState.PRACTICE:
        return activeQuiz ? (
          <Practice 
            quiz={activeQuiz} 
            onFinish={handleFinishQuiz} 
            onBack={() => setView(ViewState.DASHBOARD)} 
          />
        ) : (
          <div>Error: No quiz selected</div>
        );
      case ViewState.PROGRESS:
        return <Progress />;
      case ViewState.LIBRARY:
        return <Library quizSets={quizzes} onStartQuiz={handleStartQuiz} />;
      case ViewState.CREATE:
        return (
           <div className="max-w-2xl mx-auto">
              <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 text-center space-y-8">
                 <div className="space-y-2">
                    <h3 className="text-2xl font-bold text-gray-800">Tạo nội dung mới</h3>
                    <p className="text-gray-500">Chọn cách bạn muốn tạo đề thi hoặc bài ôn tập.</p>
                 </div>

                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Manual/Upload Option (UI Only) */}
                    <button className="p-6 rounded-xl border-2 border-dashed border-gray-200 hover:border-primary hover:bg-indigo-50 transition-all group flex flex-col items-center justify-center gap-3">
                       <DocumentArrowUpIcon className="h-10 w-10 text-gray-400 group-hover:text-primary" />
                       <span className="font-semibold text-gray-700 group-hover:text-primary">Tải lên tài liệu (PDF/Word)</span>
                       <span className="text-xs text-gray-400">Tự động trích xuất câu hỏi</span>
                    </button>

                    {/* AI Generation Option */}
                     <div className="p-6 rounded-xl border border-indigo-100 bg-indigo-50 flex flex-col items-center justify-center gap-3">
                       <SparklesIcon className="h-10 w-10 text-indigo-600" />
                       <span className="font-semibold text-indigo-900">Tạo bằng AI</span>
                       <div className="w-full space-y-2">
                          <input 
                            type="text" 
                            disabled={isGenerating}
                            value={creationTopic}
                            onChange={(e) => setCreationTopic(e.target.value)}
                            placeholder="Nhập chủ đề (VD: Sinh học lớp 12...)"
                            className="w-full px-3 py-2 rounded border border-indigo-200 focus:outline-none focus:border-primary text-sm bg-white"
                          />
                          <button 
                            onClick={handleCreateQuiz}
                            disabled={isGenerating || !creationTopic}
                            className="w-full bg-primary text-white py-2 rounded text-sm font-bold hover:bg-indigo-700 disabled:opacity-50"
                          >
                             {isGenerating ? 'Đang tạo...' : 'Tạo đề ngay'}
                          </button>
                       </div>
                    </div>
                 </div>
              </div>
           </div>
        );
      case ViewState.DASHBOARD:
      default:
        return (
          <Dashboard 
            quizSets={quizzes} 
            onStartQuiz={handleStartQuiz} 
            setView={setView} 
          />
        );
    }
  };

  return (
    <Layout currentView={view} setView={setView} user={MOCK_USER}>
      {renderContent()}
    </Layout>
  );
};

export default App;
