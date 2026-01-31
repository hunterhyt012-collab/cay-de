import React, { useState, useEffect } from 'react';
import { Question, QuizSet, ViewState } from '../types';
import { explainAnswer } from '../services/geminiService';
import { CheckCircleIcon, XCircleIcon, LightBulbIcon, ArrowPathIcon } from '@heroicons/react/24/solid';

interface PracticeProps {
  quiz: QuizSet;
  onFinish: (score: number) => void;
  onBack: () => void;
}

const Practice: React.FC<PracticeProps> = ({ quiz, onFinish, onBack }) => {
  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<(number | null)[]>(new Array(quiz.questions.length).fill(null));
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [timeLeft, setTimeLeft] = useState(quiz.questions.length * 60); // 1 min per question
  const [aiExplanation, setAiExplanation] = useState<string | null>(null);
  const [isLoadingAi, setIsLoadingAi] = useState(false);

  useEffect(() => {
    if (isSubmitted || timeLeft <= 0) return;
    const timer = setInterval(() => setTimeLeft(prev => prev - 1), 1000);
    return () => clearInterval(timer);
  }, [timeLeft, isSubmitted]);

  const handleSelect = (optionIndex: number) => {
    if (isSubmitted) return;
    const newAnswers = [...selectedAnswers];
    newAnswers[currentQIndex] = optionIndex;
    setSelectedAnswers(newAnswers);
  };

  const handleSubmit = () => {
    setIsSubmitted(true);
    const score = selectedAnswers.reduce((acc, ans, idx) => {
        return ans === quiz.questions[idx].correctAnswerIndex ? (acc || 0) + 1 : (acc || 0);
    }, 0);
    // In a real app, save score here
  };

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  const handleGetExplanation = async () => {
    const q = quiz.questions[currentQIndex];
    const userAnsIdx = selectedAnswers[currentQIndex];
    
    if (userAnsIdx === null || userAnsIdx === undefined) return;

    setIsLoadingAi(true);
    const userAnsText = q.options[userAnsIdx];
    const correctAnsText = q.options[q.correctAnswerIndex];

    const explanation = await explainAnswer(q.text, userAnsText, correctAnsText);
    setAiExplanation(explanation);
    setIsLoadingAi(false);
  };

  const currentQuestion = quiz.questions[currentQIndex];
  const isCorrect = isSubmitted && selectedAnswers[currentQIndex] === currentQuestion.correctAnswerIndex;

  // Score Calculation for Result View
  if (isSubmitted && timeLeft === 0) { // Or purely on submit
     // Calculate immediately
  }
  
  const correctCount = selectedAnswers.filter((ans, idx) => ans === quiz.questions[idx].correctAnswerIndex).length;

  return (
    <div className="max-w-3xl mx-auto pb-12">
      {/* Header Bar */}
      <div className="flex justify-between items-center mb-6 bg-white p-4 rounded-xl shadow-sm border border-gray-100 sticky top-4 z-10">
         <button onClick={onBack} className="text-gray-500 hover:text-gray-900 font-medium">← Quay lại</button>
         <div className="flex items-center space-x-4">
            <span className={`font-mono text-xl font-bold ${timeLeft < 60 ? 'text-red-500' : 'text-primary'}`}>
               {formatTime(timeLeft)}
            </span>
            <div className="w-px h-6 bg-gray-200"></div>
            <span className="text-gray-600 font-medium">
               Câu {currentQIndex + 1}/{quiz.questions.length}
            </span>
         </div>
         {!isSubmitted ? (
            <button 
               onClick={handleSubmit} 
               className="bg-secondary text-white px-4 py-2 rounded-lg font-bold hover:bg-green-600 shadow-sm"
            >
               Nộp bài
            </button>
         ) : (
            <div className="text-lg font-bold text-primary">
               Điểm: {correctCount}/{quiz.questions.length}
            </div>
         )}
      </div>

      {/* Question Card */}
      <div className="bg-white rounded-2xl p-6 md:p-10 shadow-lg border border-gray-100">
         <h3 className="text-xl md:text-2xl font-bold text-gray-800 mb-8 leading-relaxed">
            {currentQuestion.text}
         </h3>

         <div className="space-y-4">
            {currentQuestion.options.map((option, idx) => {
               let styles = "border-gray-200 hover:border-indigo-300 hover:bg-indigo-50";
               let icon = null;

               if (isSubmitted) {
                  if (idx === currentQuestion.correctAnswerIndex) {
                     styles = "bg-green-50 border-green-500 ring-1 ring-green-500";
                     icon = <CheckCircleIcon className="h-6 w-6 text-green-500" />;
                  } else if (idx === selectedAnswers[currentQIndex]) {
                     styles = "bg-red-50 border-red-500";
                     icon = <XCircleIcon className="h-6 w-6 text-red-500" />;
                  } else {
                     styles = "border-gray-100 opacity-50";
                  }
               } else if (selectedAnswers[currentQIndex] === idx) {
                  styles = "bg-indigo-50 border-primary ring-1 ring-primary";
               }

               return (
                  <button
                     key={idx}
                     onClick={() => handleSelect(idx)}
                     disabled={isSubmitted}
                     className={`w-full text-left p-4 rounded-xl border-2 transition-all flex justify-between items-center ${styles}`}
                  >
                     <span className={`font-medium ${isSubmitted && idx === currentQuestion.correctAnswerIndex ? 'text-green-700' : 'text-gray-700'}`}>
                        {String.fromCharCode(65 + idx)}. {option}
                     </span>
                     {icon}
                  </button>
               );
            })}
         </div>
         
         {/* AI Explanation Section */}
         {isSubmitted && !isCorrect && selectedAnswers[currentQIndex] !== null && (
             <div className="mt-8 pt-6 border-t border-gray-100">
                <div className="flex items-center justify-between mb-4">
                   <h4 className="font-bold text-gray-700 flex items-center">
                      <LightBulbIcon className="h-5 w-5 text-yellow-500 mr-2" />
                      Phân tích lỗi sai
                   </h4>
                   {!aiExplanation && !isLoadingAi && (
                      <button 
                        onClick={handleGetExplanation}
                        className="text-sm bg-gradient-to-r from-indigo-500 to-purple-600 text-white px-3 py-1.5 rounded-lg shadow-sm hover:shadow-md transition-shadow flex items-center"
                      >
                         <ArrowPathIcon className="h-4 w-4 mr-1" /> Hỏi AI tại sao?
                      </button>
                   )}
                </div>

                {isLoadingAi && (
                    <div className="p-4 bg-gray-50 rounded-lg animate-pulse text-sm text-gray-500">
                        Đang phân tích câu trả lời của bạn...
                    </div>
                )}

                {aiExplanation && (
                    <div className="p-4 bg-indigo-50 rounded-lg border border-indigo-100 text-gray-700 text-sm leading-relaxed">
                        <span className="font-bold text-indigo-700">Gemini AI:</span> {aiExplanation}
                    </div>
                )}
             </div>
         )}
      </div>

      {/* Footer Navigation */}
      <div className="flex justify-between mt-8">
         <button 
            disabled={currentQIndex === 0}
            onClick={() => {
                setCurrentQIndex(prev => prev - 1);
                setAiExplanation(null);
            }}
            className="px-6 py-2 rounded-lg bg-white border border-gray-200 text-gray-600 font-medium disabled:opacity-50 hover:bg-gray-50"
         >
            Câu trước
         </button>
         
         {currentQIndex < quiz.questions.length - 1 ? (
             <button 
                onClick={() => {
                    setCurrentQIndex(prev => prev + 1);
                    setAiExplanation(null);
                }}
                className="px-6 py-2 rounded-lg bg-primary text-white font-medium hover:bg-indigo-700"
             >
                Câu tiếp theo
             </button>
         ) : (
             isSubmitted && <button onClick={onBack} className="px-6 py-2 rounded-lg bg-gray-800 text-white font-medium">Hoàn tất</button>
         )}
      </div>
    </div>
  );
};

export default Practice;
