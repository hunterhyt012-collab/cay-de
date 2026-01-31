import React, { useState } from 'react';
import { ViewState, User } from '../types';
import {
  HomeIcon,
  BookOpenIcon,
  ChartBarIcon,
  PlusCircleIcon,
  Bars3Icon,
  XMarkIcon,
  BellIcon
} from '@heroicons/react/24/outline';

interface LayoutProps {
  children: React.ReactNode;
  currentView: ViewState;
  setView: (view: ViewState) => void;
  user: User;
}

const Layout: React.FC<LayoutProps> = ({ children, currentView, setView, user }) => {
  const [isSidebarOpen, setSidebarOpen] = React.useState<boolean>(false);

  const navItems = [
    { id: ViewState.DASHBOARD, label: 'Bài học của tôi', icon: HomeIcon },
    { id: ViewState.LIBRARY, label: 'Thư viện', icon: BookOpenIcon },
    { id: ViewState.PROGRESS, label: 'Tiến độ học', icon: ChartBarIcon },
  ];

  const handleNavClick = (view: ViewState) => {
    setView(view);
    setSidebarOpen(false); // Close sidebar on mobile after click
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col md:flex-row font-sans text-slate-800">
      {/* Mobile Header */}
      <div className="md:hidden bg-white p-4 flex justify-between items-center shadow-sm sticky top-0 z-20">
        <h1 className="text-xl font-bold text-primary">Cày Đề Cấp Tốc</h1>
        <button onClick={() => setSidebarOpen(!isSidebarOpen)}>
          {isSidebarOpen ? <XMarkIcon className="h-6 w-6" /> : <Bars3Icon className="h-6 w-6" />}
        </button>
      </div>

      {/* Sidebar Overlay (Mobile) */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-10 md:hidden"
          role="button"
          tabIndex={0}
          aria-label="Đóng menu"
          onClick={() => setSidebarOpen(false)}
          onKeyDown={e => {
            if (e.key === 'Enter' || e.key === ' ') setSidebarOpen(false);
          }}
        />
      )}

      {/* Sidebar Navigation */}
      <aside className={`
        fixed inset-y-0 left-0 z-20 w-64 bg-white border-r border-gray-200 transform transition-transform duration-300 ease-in-out
        md:relative md:translate-x-0
        ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
              `}>
        <div className="p-6 hidden md:block">
          <h1 className="text-2xl font-bold text-primary">Cày Đề</h1>
          <p className="text-xs text-gray-500 mt-1">Ôn thi cấp tốc & hiệu quả</p>
        </div>
        <div className="p-4 flex items-center space-x-3 mb-6 mx-2 bg-indigo-50 rounded-xl">
          <img src={user.avatar} alt="Avatar" className="w-10 h-10 rounded-full border-2 border-white shadow-sm" />
          <div>
            <p className="font-semibold text-sm">{user.name}</p>
            <p className="text-xs text-green-600 font-medium">Streak: {user.streak} 🔥</p>
          </div>
        </div>
        <nav className="px-4 space-y-1">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className={`flex items-center space-x-3 w-full px-4 py-3 rounded-lg transition-colors ${currentView === item.id
                ? 'bg-primary text-white shadow-md'
                : 'text-gray-600 hover:bg-gray-100'
                }`}
            >
              <item.icon className="h-5 w-5" />
              <span className="font-medium">{item.label}</span>
            </button>
          ))}
        </nav>
        <div className="absolute bottom-6 left-0 right-0 px-6">
          <button
            onClick={() => handleNavClick(ViewState.CREATE)}
            className="w-full flex items-center justify-center space-x-2 bg-gradient-to-r from-primary to-indigo-600 text-white py-3 rounded-xl shadow-lg hover:shadow-xl transition-all"
          >
            <PlusCircleIcon className="h-6 w-6" />
            <span className="font-bold">Tạo nội dung</span>
          </button>
        </div>
      </aside>
      {/* Main Content */}
      <main className="flex-1 p-4 md:p-8 overflow-y-auto h-[calc(100vh-64px)] md:h-screen">
        <div className="max-w-5xl mx-auto">
          {/* Desktop Header area */}
          <div className="hidden md:flex justify-between items-center mb-8">
            <div>
              <h2 className="text-2xl font-bold text-gray-800">
                {currentView === ViewState.DASHBOARD && 'Xin chào!'}
                {currentView === ViewState.LIBRARY && 'Thư viện Cộng đồng'}
                {currentView === ViewState.PROGRESS && 'Thống kê học tập'}
                {currentView === ViewState.CREATE && 'Tạo đề mới'}
                {currentView === ViewState.PRACTICE && 'Luyện tập'}
              </h2>
              {currentView === ViewState.DASHBOARD && <p className="text-gray-500">Hôm nay bạn muốn ôn tập gì?</p>}
            </div>
            <div className="flex items-center space-x-4">
              <button className="p-2 bg-white rounded-full text-gray-400 hover:text-primary shadow-sm border border-gray-100">
                <BellIcon className="h-6 w-6" />
              </button>
            </div>
          </div>
          {children}
        </div>
      </main>
    </div>
  );
}

export default Layout;
