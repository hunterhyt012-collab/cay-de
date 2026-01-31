import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Dashboard from '../pages/Dashboard';
import Library from '../pages/Library';
import Practice from '../pages/Practice';
import Progress from '../pages/Progress';
import Layout from '../components/Layout';

function App() {
    return (
        <Router>
            <Layout>
                <Routes>
                    <Route path="/" element={<Dashboard />} />
                    <Route path="/library" element={<Library />} />
                    <Route path="/practice" element={<Practice />} />
                    <Route path="/progress" element={<Progress />} />
                </Routes>
            </Layout>
        </Router>
    );
}

export default App;
