/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { motion } from 'motion/react';
import Layout from './components/Layout';
import Home from './pages/Home';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Details from './pages/Details';
import Player from './pages/Player';
import Search from './pages/Search';
import Profile from './pages/Profile';
import Settings from './pages/Settings';
import History from './pages/History';
import UpdatePassword from './pages/UpdatePassword';
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';

function PageTransition({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="w-full h-full"
    >
      {children}
    </motion.div>
  );
}

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <Routes location={location}>
      <Route path="/login" element={<PageTransition><Login /></PageTransition>} />
      <Route path="/signup" element={<PageTransition><Signup /></PageTransition>} />
      <Route path="/update-password" element={<PageTransition><UpdatePassword /></PageTransition>} />
      <Route path="/admin/login" element={<PageTransition><AdminLogin /></PageTransition>} />
      <Route path="/admin/dashboard" element={<PageTransition><AdminDashboard /></PageTransition>} />
      <Route path="/admin" element={<Navigate to="/admin/dashboard" replace />} />
      
      <Route element={<Layout />}>
        <Route path="/" element={<PageTransition><Home /></PageTransition>} />
        <Route path="/title/:id" element={<PageTransition><Details /></PageTransition>} />
        <Route path="/play/:id" element={<PageTransition><Player /></PageTransition>} />
        <Route path="/search" element={<PageTransition><Search /></PageTransition>} />
        <Route path="/profile" element={<PageTransition><Profile /></PageTransition>} />
        <Route path="/settings" element={<PageTransition><Settings /></PageTransition>} />
        <Route path="/history" element={<PageTransition><History /></PageTransition>} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}

export default function App() {

  return (
    <Router>
      <AnimatedRoutes />
    </Router>
  );
}

