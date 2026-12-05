import React, { useState, useEffect } from 'react';
import { 
  Shield, Clock, ArrowRight, ThumbsUp, Award, FileText, 
  Code, PenTool, Camera, UserCheck, Plus, Trash2, Edit2, 
  AlertTriangle, CheckCircle, ChevronRight, X, Upload, 
  Search, Filter, ExternalLink, Flag, MessageSquare, BarChart3,
  Users, Layers, Settings, RefreshCw, Eye, EyeOff, LogIn, LogOut
} from 'lucide-react';
import './App.css';
import { API_BASE } from './api/client.js';

export default function App() {
  const [currentView, setCurrentView] = useState('home'); // home | challenges | challenge-detail | leaderboard | profile | admin | auth
  const [authMode, setAuthMode] = useState('login'); // login | register
  const [currentUser, setCurrentUser] = useState(null);
  const [categories, setCategories] = useState([]);
  const [challenges, setChallenges] = useState([]);
  const [activeChallengeId, setActiveChallengeId] = useState(1);
  const [selectedChallenge, setSelectedChallenge] = useState(null);
  const [myVotes, setMyVotes] = useState({ voted_ids: [], remaining: 3 });
  const [leaderboard, setLeaderboard] = useState([]);
  
  // Auth Form State
  const [authForm, setAuthForm] = useState({ username: '', email: '', password: '', rememberMe: false });
  const [showPassword, setShowPassword] = useState(false);
  const [authError, setAuthError] = useState('');

  // Modals & form states
  const [activeSubmissionModal, setActiveSubmissionModal] = useState(null);
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState('');
  const [editingCommentId, setEditingCommentId] = useState(null);
  const [editCommentText, setEditCommentText] = useState('');
  
  // Submit Entry form state
  const [showSubmitModal, setShowSubmitModal] = useState(false);
  const [submitForm, setSubmitForm] = useState({ title: '', description: '', media_type: 'IMAGE', code_content: '', file: null });
  const [submitFileError, setSubmitFileError] = useState('');

  // Report modal state
  const [showReportModal, setShowReportModal] = useState(null);
  const [reportReason, setReportReason] = useState('Plagiarism / Template Reuse');
  const [reportDetails, setReportDetails] = useState('');

  // Admin state
  const [adminTab, setAdminTab] = useState('overview'); // overview | challenges | categories | reports | users
  const [adminStats, setAdminStats] = useState(null);
  const [adminReports, setAdminReports] = useState([]);
  const [adminUsers, setAdminUsers] = useState([]);
  
  // Challenge CRUD Form
  const [showChallengeForm, setShowChallengeForm] = useState(false);
  const [challengeFormData, setChallengeFormData] = useState({ id: null, title: '', category_id: 1, description: '', rules: '', status: 'SUBMISSION', deadline_hours: 24, pdf_file: null });
  const [pdfFileError, setPdfFileError] = useState('');

  // Category CRUD Form
  const [showCategoryModal, setShowCategoryModal] = useState(false);
  const [categoryFormData, setCategoryFormData] = useState({ id: null, name: '', description: '', color: '#2563eb' });

  // Avatar upload state
  const [avatarError, setAvatarError] = useState('');
  const [avatarSuccess, setAvatarSuccess] = useState('');

  // Fetch initial data
  useEffect(() => {
    fetchCurrentUser();
    fetchCategories();
    fetchChallenges();
    fetchLeaderboard();
  }, []);

  useEffect(() => {
    if (activeChallengeId) {
      fetchChallengeDetail(activeChallengeId);
    }
  }, [activeChallengeId, currentUser]);

  const fetchCurrentUser = async () => {
    try {
      const res = await fetch(`${API_BASE}/api/auth/me`, { credentials: 'include' });
      if (res.ok) {
        const data = await res.json();
        setCurrentUser(data.user || data);
      } else {
        setCurrentUser(null);
      }
    } catch (e) {
      console.error('Failed to fetch user', e);
    }
  };

  const fetchCategories = async () => {
    try {
      const res = await fetch(`${API_BASE}/api/categories`);
      if (res.ok) setCategories(await res.json());
    } catch (e) {
      console.error(e);
    }
  };

  const fetchChallenges = async () => {
    try {
      const res = await fetch(`${API_BASE}/api/challenges`);
      if (res.ok) setChallenges(await res.json());
    } catch (e) {
      console.error(e);
    }
  };

  const fetchChallengeDetail = async (id) => {
    try {
      const res = await fetch(`${API_BASE}/api/challenges/${id}`);
      if (res.ok) {
        const data = await res.json();
        setSelectedChallenge(data);
        if (currentUser) {
          fetchMyVotes(id);
        }
      }
    } catch (e) {
      console.error(e);
    }
  };

  const fetchMyVotes = async (chId) => {
    try {
      const res = await fetch(`${API_BASE}/api/challenges/${chId}/my-votes`);
      if (res.ok) setMyVotes(await res.json());
    } catch (e) {
      console.error(e);
    }
  };

  const fetchLeaderboard = async () => {
    try {
      const res = await fetch(`${API_BASE}/api/leaderboard`);
      if (res.ok) setLeaderboard(await res.json());
    } catch (e) {
      console.error(e);
    }
  };

  const fetchAdminData = async () => {
    try {
      const [sRes, rRes, uRes] = await Promise.all([
        fetch(`${API_BASE}/api/admin/stats`),
        fetch(`${API_BASE}/api/reports`),
        fetch(`${API_BASE}/api/admin/users`)
      ]);
      if (sRes.ok) setAdminStats(await sRes.json());
      if (rRes.ok) setAdminReports(await rRes.json());
      if (uRes.ok) setAdminUsers(await uRes.json());
    } catch (e) {
      console.error(e);
    }
  };

  // ----------------- AUTH HANDLERS -----------------
  const handleAuthSubmit = async (e) => {
    e.preventDefault();
    setAuthError('');

    if (authMode === 'login') {
      try {
        const res = await fetch(`${API_BASE}/api/auth/login`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          credentials: 'include',
          body: JSON.stringify({
            email_or_username: authForm.email,
            password: authForm.password
          })
        });
        const data = await res.json();
        if (res.ok) {
          setCurrentUser(data.user);
          setCurrentView('home');
          setAuthForm({ username: '', email: '', password: '', rememberMe: false });
        } else {
          setAuthError(data.message || data.error || 'Login failed. Please check your credentials.');
        }
      } catch (err) {
        setAuthError('Connection error. Ensure backend is running.');
      }
    } else {
      // Register
      try {
        const res = await fetch(`${API_BASE}/api/auth/register`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          credentials: 'include',
          body: JSON.stringify({
            name: authForm.username,
            username: authForm.username,
            email: authForm.email,
            password: authForm.password
          })
        });
        const data = await res.json();
        if (res.ok) {
          setCurrentUser(data.user);
          setCurrentView('home');
          setAuthForm({ username: '', email: '', password: '', rememberMe: false });
        } else {
          setAuthError(data.message || data.error || 'Registration failed.');
        }
      } catch (err) {
        setAuthError('Connection error. Ensure backend is running.');
      }
    }
  };

  const handleQuickDemoLogin = async (role) => {
    setAuthError('');
    const targetEmail = role === 'ADMIN' ? 'admin@skillarena.edu' : 'alex@skillarena.edu';
    try {
      const res = await fetch(`${API_BASE}/api/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ email_or_username: targetEmail, password: 'Password123!' })
      });
      const data = await res.json();
      if (res.ok) {
        setCurrentUser(data.user);
        setCurrentView('home');
      }
    } catch (e) {
      console.error(e);
    }
  };

  const handleLogout = async () => {
    try {
      await fetch(`${API_BASE}/api/auth/logout`, { method: 'POST', credentials: 'include' });
      setCurrentUser(null);
      setCurrentView('auth');
      setAuthMode('login');
    } catch (e) {
      console.error(e);
    }
  };

  const handleSwitchRole = async (targetRole) => {
    try {
      const res = await fetch(`${API_BASE}/api/users/switch-role`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ role: targetRole })
      });
      if (res.ok) {
        await fetchCurrentUser();
        if (targetRole === 'USER' && currentView === 'admin') {
          setCurrentView('home');
        }
      }
    } catch (e) {
      console.error(e);
    }
  };

  // ----------------- VOTING -----------------
  const handleVote = async (subId) => {
    if (!currentUser) {
      setCurrentView('auth');
      setAuthMode('login');
      return;
    }
    try {
      const res = await fetch(`${API_BASE}/api/submissions/${subId}/vote`, { method: 'POST' });
      const data = await res.json();
      if (!res.ok) {
        alert(data.error || 'Voting failed');
        return;
      }
      fetchChallengeDetail(activeChallengeId);
    } catch (e) {
      console.error(e);
    }
  };

  // ----------------- COMMENTS CRUD -----------------
  const openSubmissionModal = async (sub) => {
    setActiveSubmissionModal(sub);
    try {
      const res = await fetch(`${API_BASE}/api/submissions/${sub.id}/comments`);
      if (res.ok) setComments(await res.json());
    } catch (e) {
      console.error(e);
    }
  };

  const handleAddComment = async (e) => {
    e.preventDefault();
    if (!currentUser) {
      setCurrentView('auth');
      return;
    }
    if (!newComment.trim() || !activeSubmissionModal) return;
    try {
      const res = await fetch(`${API_BASE}/api/submissions/${activeSubmissionModal.id}/comments`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content: newComment.trim() })
      });
      if (res.ok) {
        setNewComment('');
        const cRes = await fetch(`${API_BASE}/api/submissions/${activeSubmissionModal.id}/comments`);
        if (cRes.ok) setComments(await cRes.json());
      }
    } catch (e) {
      console.error(e);
    }
  };

  const handleEditComment = async (cid) => {
    if (!editCommentText.trim()) return;
    try {
      const res = await fetch(`${API_BASE}/api/comments/${cid}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content: editCommentText.trim() })
      });
      if (res.ok) {
        setEditingCommentId(null);
        setEditCommentText('');
        const cRes = await fetch(`${API_BASE}/api/submissions/${activeSubmissionModal.id}/comments`);
        if (cRes.ok) setComments(await cRes.json());
      }
    } catch (e) {
      console.error(e);
    }
  };

  const handleDeleteComment = async (cid) => {
    if (!window.confirm('Delete this comment?')) return;
    try {
      const res = await fetch(`${API_BASE}/api/comments/${cid}`, { method: 'DELETE' });
      if (res.ok) {
        const cRes = await fetch(`${API_BASE}/api/submissions/${activeSubmissionModal.id}/comments`);
        if (cRes.ok) setComments(await cRes.json());
      }
    } catch (e) {
      console.error(e);
    }
  };

  // ----------------- SUBMISSION CRUD & FILE UPLOAD #2 -----------------
  const handleSubmissionFileChange = (e) => {
    const file = e.target.files[0];
    setSubmitFileError('');
    if (!file) return;

    const allowed = ['image/jpeg', 'image/png', 'image/webp'];
    if (!allowed.includes(file.type)) {
      setSubmitFileError('Invalid file format. Only JPG, PNG, and WEBP images are accepted.');
      e.target.value = '';
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setSubmitFileError('File exceeds 5MB limit. Please upload a smaller image.');
      e.target.value = '';
      return;
    }
    setSubmitForm({ ...submitForm, file });
  };

  const handleSubmitEntry = async (e) => {
    e.preventDefault();
    if (!currentUser) {
      setCurrentView('auth');
      return;
    }
    if (!submitForm.title.trim()) {
      alert('Title is required');
      return;
    }
    const formData = new FormData();
    formData.append('title', submitForm.title.trim());
    formData.append('description', submitForm.description.trim());
    formData.append('media_type', submitForm.media_type);
    formData.append('code_content', submitForm.code_content);
    if (submitForm.file) {
      formData.append('image_file', submitForm.file);
    }

    try {
      const res = await fetch(`${API_BASE}/api/challenges/${activeChallengeId}/submissions`, {
        method: 'POST',
        body: formData
      });
      const data = await res.json();
      if (!res.ok) {
        alert(data.error || 'Submission failed');
        return;
      }
      setShowSubmitModal(false);
      setSubmitForm({ title: '', description: '', media_type: 'IMAGE', code_content: '', file: null });
      fetchChallengeDetail(activeChallengeId);
      fetchChallenges();
    } catch (e) {
      console.error(e);
    }
  };

  const handleDeleteSubmission = async (subId) => {
    if (!window.confirm('Are you sure you want to delete this submission?')) return;
    try {
      const res = await fetch(`${API_BASE}/api/submissions/${subId}`, { method: 'DELETE' });
      if (res.ok) {
        setActiveSubmissionModal(null);
        fetchChallengeDetail(activeChallengeId);
        fetchChallenges();
      }
    } catch (e) {
      console.error(e);
    }
  };

  // ----------------- REPORTS CRUD -----------------
  const handleSubmitReport = async (e) => {
    e.preventDefault();
    if (!currentUser) {
      setCurrentView('auth');
      return;
    }
    if (!showReportModal) return;
    try {
      const res = await fetch(`${API_BASE}/api/submissions/${showReportModal.id}/report`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ reason: reportReason, details: reportDetails })
      });
      if (res.ok) {
        alert('Thank you. The report has been filed for moderator review.');
        setShowReportModal(null);
        setReportDetails('');
      }
    } catch (e) {
      console.error(e);
    }
  };

  const handleResolveReport = async (rid, action) => {
    try {
      const res = await fetch(`${API_BASE}/api/reports/${rid}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: 'RESOLVED', action })
      });
      if (res.ok) {
        fetchAdminData();
        fetchChallenges();
      }
    } catch (e) {
      console.error(e);
    }
  };

  // ----------------- CHALLENGES CRUD & PDF BRIEF UPLOAD #3 -----------------
  const handlePdfFileChange = (e) => {
    const file = e.target.files[0];
    setPdfFileError('');
    if (!file) return;

    if (file.type !== 'application/pdf' && !file.name.toLowerCase().endsWith('.pdf')) {
      setPdfFileError('Invalid file type. Only PDF documents (.pdf) are accepted.');
      e.target.value = '';
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      setPdfFileError('File exceeds 10MB limit. Please upload a smaller document.');
      e.target.value = '';
      return;
    }
    setChallengeFormData({ ...challengeFormData, pdf_file: file });
  };

  const handleSaveChallenge = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append('title', challengeFormData.title.trim());
    formData.append('category_id', challengeFormData.category_id);
    formData.append('description', challengeFormData.description.trim());
    formData.append('rules', challengeFormData.rules.trim());
    formData.append('status', challengeFormData.status);
    formData.append('deadline_hours', challengeFormData.deadline_hours);
    if (challengeFormData.pdf_file) {
      formData.append('pdf_file', challengeFormData.pdf_file);
    }

    const url = challengeFormData.id 
      ? `${API_BASE}/api/challenges/${challengeFormData.id}` 
      : `${API_BASE}/api/challenges`;
    const method = challengeFormData.id ? 'PUT' : 'POST';

    try {
      const res = await fetch(url, { method, body: formData });
      if (res.ok) {
        setShowChallengeForm(false);
        setChallengeFormData({ id: null, title: '', category_id: categories[0]?.id || 1, description: '', rules: '', status: 'SUBMISSION', deadline_hours: 24, pdf_file: null });
        fetchChallenges();
        fetchAdminData();
      }
    } catch (e) {
      console.error(e);
    }
  };

  const handleDeleteChallenge = async (id) => {
    if (!window.confirm('Delete this challenge and all associated submissions and comments?')) return;
    try {
      const res = await fetch(`${API_BASE}/api/challenges/${id}`, { method: 'DELETE' });
      if (res.ok) {
        fetchChallenges();
        fetchAdminData();
      }
    } catch (e) {
      console.error(e);
    }
  };

  const handleAdvanceStatus = async (id, nextStatus) => {
    try {
      const res = await fetch(`${API_BASE}/api/challenges/${id}/status`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: nextStatus })
      });
      if (res.ok) {
        fetchChallenges();
        fetchChallengeDetail(id);
        fetchLeaderboard();
        fetchAdminData();
      }
    } catch (e) {
      console.error(e);
    }
  };

  // ----------------- CATEGORIES CRUD -----------------
  const handleSaveCategory = async (e) => {
    e.preventDefault();
    const url = categoryFormData.id 
      ? `${API_BASE}/api/categories/${categoryFormData.id}` 
      : `${API_BASE}/api/categories`;
    const method = categoryFormData.id ? 'PUT' : 'POST';

    try {
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(categoryFormData)
      });
      if (res.ok) {
        setShowCategoryModal(false);
        setCategoryFormData({ id: null, name: '', description: '', color: '#2563eb' });
        fetchCategories();
      } else {
        const d = await res.json();
        alert(d.error || 'Failed to save category');
      }
    } catch (e) {
      console.error(e);
    }
  };

  const handleDeleteCategory = async (id) => {
    if (!window.confirm('Delete this category?')) return;
    try {
      const res = await fetch(`${API_BASE}/api/categories/${id}`, { method: 'DELETE' });
      if (res.ok) {
        fetchCategories();
      } else {
        const d = await res.json();
        alert(d.error || 'Failed to delete');
      }
    } catch (e) {
      console.error(e);
    }
  };

  // ----------------- PROFILE AVATAR UPLOAD #1 -----------------
  const handleAvatarUpload = async (e) => {
    const file = e.target.files[0];
    setAvatarError('');
    setAvatarSuccess('');
    if (!file) return;

    const allowed = ['image/jpeg', 'image/png', 'image/webp'];
    if (!allowed.includes(file.type)) {
      setAvatarError('Invalid format. Profile pictures must be JPG, PNG, or WEBP.');
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      setAvatarError('File exceeds 2MB limit. Please upload a smaller image.');
      return;
    }

    const formData = new FormData();
    formData.append('file', file);
    try {
      const res = await fetch(`${API_BASE}/api/users/avatar`, {
        method: 'POST',
        body: formData
      });
      if (res.ok) {
        setAvatarSuccess('Profile photo updated successfully.');
        fetchCurrentUser();
      } else {
        const d = await res.json();
        setAvatarError(d.error || 'Upload failed');
      }
    } catch (e) {
      console.error(e);
      setAvatarError('Network error uploading avatar.');
    }
  };

  const handleToggleUserRole = async (uid, currentRole) => {
    const nextRole = currentRole === 'ADMIN' ? 'USER' : 'ADMIN';
    try {
      const res = await fetch(`${API_BASE}/api/admin/users/${uid}/role`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ role: nextRole })
      });
      if (res.ok) {
        fetchAdminData();
        fetchCurrentUser();
      }
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div className="page">
      {/* Top Navbar */}
      <header className="navbar">
        <div className="container nav-content">
          <div className="nav-left">
            <button onClick={() => setCurrentView('home')} className="brand">
              <Shield size={20} className="brand-icon" />
              <span className="brand-name">SkillArena</span>
            </button>

            <nav className="nav-links">
              <button 
                onClick={() => setCurrentView('home')} 
                className={`nav-link ${currentView === 'home' ? 'active' : ''}`}
              >
                Home
              </button>
              <button 
                onClick={() => setCurrentView('challenges')} 
                className={`nav-link ${currentView === 'challenges' || currentView === 'challenge-detail' ? 'active' : ''}`}
              >
                Challenges
              </button>
              <button 
                onClick={() => setCurrentView('leaderboard')} 
                className={`nav-link ${currentView === 'leaderboard' ? 'active' : ''}`}
              >
                Leaderboard
              </button>
              {currentUser?.role === 'ADMIN' && (
                <button 
                  onClick={() => { setCurrentView('admin'); fetchAdminData(); }} 
                  className={`nav-link ${currentView === 'admin' ? 'active' : ''}`}
                >
                  Admin Portal
                </button>
              )}
            </nav>
          </div>

          <div className="nav-actions">
            {currentUser ? (
              <>
                {/* Role Switcher */}
                <div className="role-switcher">
                  <span className="role-label">Role:</span>
                  <button 
                    onClick={() => handleSwitchRole(currentUser.role === 'ADMIN' ? 'USER' : 'ADMIN')}
                    className="btn btn-sm btn-outline role-toggle"
                    title="Switch between Normal User and Admin for grading demonstration"
                  >
                    <UserCheck size={14} />
                    <span>{currentUser.role === 'ADMIN' ? 'Admin' : 'Normal User'}</span>
                  </button>
                </div>

                <button onClick={() => setCurrentView('profile')} className="user-profile-btn" title="View Profile">
                  <div className="nav-avatar">
                    {currentUser.avatar_url ? (
                      <img src={`${API_BASE}${currentUser.avatar_url}`} alt="avatar" />
                    ) : (
                      currentUser.username?.substring(0, 2).toUpperCase() || 'U'
                    )}
                  </div>
                  <span className="nav-username">@{currentUser.username}</span>
                </button>

                <button onClick={handleLogout} className="btn btn-sm btn-secondary" title="Sign Out">
                  <LogOut size={13} />
                  <span>Logout</span>
                </button>
              </>
            ) : (
              <div className="auth-nav-btns">
                <button 
                  onClick={() => { setCurrentView('auth'); setAuthMode('login'); }}
                  className="btn btn-sm btn-secondary"
                >
                  Log In
                </button>
                <button 
                  onClick={() => { setCurrentView('auth'); setAuthMode('register'); }}
                  className="btn btn-sm btn-primary"
                >
                  Sign Up
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="main-content">
        {/* VIEW: AUTHENTICATION (LOGIN & SIGN UP PAGE 2) */}
        {currentView === 'auth' && (
          <div className="auth-page-container">
            <div className="auth-split-grid">
              {/* Left Side: Product Context & Showcase */}
              <div className="auth-left-panel">
                <div className="auth-left-content">
                  <div className="auth-brand-badge">
                    <Shield size={24} className="brand-icon" />
                    <span className="auth-brand-title">SkillArena</span>
                  </div>

                  <h1 className="auth-hero-heading">
                    Enter the arena.<br />Prove your craft.
                  </h1>

                  <p className="auth-hero-desc">
                    Join daily creative competitions in design, code, writing, and photography.
                  </p>

                  <div className="auth-feature-list">
                    <div className="auth-feature-item">
                      <div className="feature-icon-box">🏆</div>
                      <div>
                        <strong>Daily creative challenges</strong>
                        <p>Fresh prompts released every 24 hours with clear constraints.</p>
                      </div>
                    </div>

                    <div className="auth-feature-item">
                      <div className="feature-icon-box">🗳️</div>
                      <div>
                        <strong>Vote on community entries</strong>
                        <p>Blind peer evaluation and fair community scoring.</p>
                      </div>
                    </div>

                    <div className="auth-feature-item">
                      <div className="feature-icon-box">👑</div>
                      <div>
                        <strong>Win and defend your title</strong>
                        <p>Earn placement points, hold titles, and build your winning streak.</p>
                      </div>
                    </div>
                  </div>

                  {/* Context Cards */}
                  <div className="auth-mini-cards-row">
                    <div className="auth-mini-card">
                      <span className="mini-card-tag">TODAY'S CHALLENGE</span>
                      <strong className="mini-card-title">Design a Public Transit Screen</strong>
                      <div className="mini-card-footer">
                        <span>⏰ 06:22:10 left</span>
                        <span>48 entries</span>
                      </div>
                    </div>

                    <div className="auth-mini-card">
                      <span className="mini-card-tag">TOP CREATORS THIS WEEK</span>
                      <div className="mini-leader-item">🥇 @alex_craft <span>1,240 pts</span></div>
                      <div className="mini-leader-item">🥈 @maya_ux <span>980 pts</span></div>
                      <div className="mini-leader-item">🥉 @dev_rohit <span>840 pts</span></div>
                    </div>
                  </div>

                  <div className="auth-community-tag">
                    <span className="dot-live" /> Over 2,400 creators battling daily.
                  </div>
                </div>
              </div>

              {/* Right Side: Login & Register Form Card */}
              <div className="auth-right-panel">
                <div className="auth-card">
                  <div className="auth-tabs">
                    <button 
                      onClick={() => { setAuthMode('login'); setAuthError(''); }} 
                      className={`auth-tab-btn ${authMode === 'login' ? 'active' : ''}`}
                    >
                      Login
                    </button>
                    <button 
                      onClick={() => { setAuthMode('register'); setAuthError(''); }} 
                      className={`auth-tab-btn ${authMode === 'register' ? 'active' : ''}`}
                    >
                      Register
                    </button>
                  </div>

                  <div className="auth-card-body">
                    <h2 className="auth-card-title">
                      {authMode === 'login' ? 'Welcome back' : 'Create your account'}
                    </h2>
                    <p className="auth-card-subtitle">
                      {authMode === 'login' 
                        ? 'Enter your credentials to access your challenges' 
                        : 'Sign up to submit entries and participate in peer voting'}
                    </p>

                    {authError && <div className="form-error-alert">{authError}</div>}

                    <form onSubmit={handleAuthSubmit} className="auth-form">
                      {authMode === 'register' && (
                        <div className="form-group">
                          <label className="form-label">Username</label>
                          <input 
                            type="text" 
                            value={authForm.username} 
                            onChange={e => setAuthForm({ ...authForm, username: e.target.value })} 
                            className="form-input" 
                            placeholder="e.g. creative_dev"
                            required
                          />
                        </div>
                      )}

                      <div className="form-group">
                        <label className="form-label">Email Address</label>
                        <input 
                          type="email" 
                          value={authForm.email} 
                          onChange={e => setAuthForm({ ...authForm, email: e.target.value })} 
                          className="form-input" 
                          placeholder="you@example.com"
                          required
                        />
                      </div>

                      <div className="form-group">
                        <div className="form-label-row">
                          <label className="form-label">Password</label>
                          {authMode === 'login' && (
                            <a href="#" onClick={(e) => { e.preventDefault(); alert('Password reset link simulated for academic project.'); }} className="link-action">
                              Forgot password?
                            </a>
                          )}
                        </div>
                        <div className="password-input-wrap">
                          <input 
                            type={showPassword ? 'text' : 'password'} 
                            value={authForm.password} 
                            onChange={e => setAuthForm({ ...authForm, password: e.target.value })} 
                            className="form-input" 
                            placeholder="••••••••"
                            required
                          />
                          <button 
                            type="button" 
                            onClick={() => setShowPassword(!showPassword)} 
                            className="password-toggle-btn"
                          >
                            {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                          </button>
                        </div>
                      </div>

                      {authMode === 'login' && (
                        <div className="remember-me-row">
                          <label className="checkbox-label">
                            <input 
                              type="checkbox" 
                              checked={authForm.rememberMe} 
                              onChange={e => setAuthForm({ ...authForm, rememberMe: e.target.checked })} 
                            />
                            <span>Remember me</span>
                          </label>
                        </div>
                      )}

                      <button type="submit" className="btn btn-primary btn-block">
                        {authMode === 'login' ? 'Login' : 'Create Account'}
                      </button>

                      <div className="auth-divider">
                        <span>or</span>
                      </div>

                      <button 
                        type="button" 
                        onClick={() => handleQuickDemoLogin('USER')} 
                        className="btn btn-secondary btn-block google-btn"
                      >
                        Continue with Google
                      </button>
                    </form>

                    {/* Quick Evaluator Access for Supervisor */}
                    <div className="supervisor-quick-access">
                      <div className="quick-access-title">Demo Quick Access:</div>
                      <div className="quick-access-buttons">
                        <button 
                          onClick={() => handleQuickDemoLogin('USER')} 
                          className="btn btn-sm btn-outline"
                        >
                          Login as Normal User (Alex)
                        </button>
                        <button 
                          onClick={() => handleQuickDemoLogin('ADMIN')} 
                          className="btn btn-sm btn-outline text-admin"
                        >
                          Login as Administrator (Admin)
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* VIEW 1: HOME PAGE */}
        {currentView === 'home' && (
          <div>
            <section className="hero">
              <div className="container hero-content">
                <div className="hero-grid">
                  <div>
                    <span className="badge badge-live">Daily round active · 24-hour cycle</span>
                    <h1 className="hero-title">
                      One daily creative challenge.<br />
                      24 hours to submit. The community votes.
                    </h1>
                    <p className="hero-subtitle">
                      Every day at midnight UTC, a single prompt is published across design, frontend code, writing, or photography. Submit one piece of work, review what other people built, and vote for the best entries.
                    </p>
                    <div className="hero-cta">
                      <button 
                        onClick={() => { setActiveChallengeId(1); setCurrentView('challenge-detail'); }}
                        className="btn btn-primary"
                      >
                        Enter today's arena
                        <ArrowRight size={16} />
                      </button>
                      <button onClick={() => setCurrentView('challenges')} className="btn btn-secondary">
                        Browse all challenges
                      </button>
                    </div>

                    <div className="concrete-specs">
                      <div className="spec-item">
                        <span className="spec-value">24h</span>
                        <span className="spec-label">submission window</span>
                      </div>
                      <div className="spec-divider" />
                      <div className="spec-item">
                        <span className="spec-value">3</span>
                        <span className="spec-label">votes per person</span>
                      </div>
                      <div className="spec-divider" />
                      <div className="spec-item">
                        <span className="spec-value">4</span>
                        <span className="spec-label">categories rotated</span>
                      </div>
                      <div className="spec-divider" />
                      <div className="spec-item">
                        <span className="spec-value">+10 pts</span>
                        <span className="spec-label">1st place finish</span>
                      </div>
                    </div>
                  </div>

                  {/* Right side: Today's live challenge card */}
                  <div>
                    {selectedChallenge && (
                      <div className="challenge-card live-hero-card">
                        <div className="card-top-meta">
                          <span className="badge" style={{ borderColor: selectedChallenge.category_color, color: selectedChallenge.category_color }}>
                            {selectedChallenge.category_name}
                          </span>
                          <span className="challenge-status">
                            <Clock size={13} />
                            Phase: {selectedChallenge.status}
                          </span>
                        </div>
                        <h3 className="live-card-title">{selectedChallenge.title}</h3>
                        <p className="live-card-desc">{selectedChallenge.description}</p>
                        
                        <div className="live-card-rules">
                          <strong>Rules & Constraints:</strong>
                          <p>{selectedChallenge.rules}</p>
                        </div>

                        {selectedChallenge.pdf_url && (
                          <div className="pdf-brief-link">
                            <a 
                              href={`${API_BASE}${selectedChallenge.pdf_url}`} 
                              target="_blank" 
                              rel="noreferrer" 
                              className="btn btn-sm btn-secondary"
                            >
                              <FileText size={14} />
                              Download Technical Brief (PDF)
                            </a>
                          </div>
                        )}

                        <div className="live-card-footer">
                          <div className="entries-count-text">
                            <strong>{selectedChallenge.submissions?.length || 0}</strong> submissions received
                          </div>
                          <button 
                            onClick={() => { setActiveChallengeId(selectedChallenge.id); setCurrentView('challenge-detail'); }}
                            className="btn btn-primary btn-sm"
                          >
                            Open Challenge
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </section>

            {/* How It Works */}
            <section className="section bg-subtle">
              <div className="container">
                <div className="section-header">
                  <h2 className="section-title">How the daily round works</h2>
                  <p className="section-desc">
                    A clean, four-step cadence designed to reward deliberate practice and peer review.
                  </p>
                </div>

                <div className="steps-grid">
                  <div className="step-card">
                    <div className="step-number">01</div>
                    <h3 className="step-title">Prompt drops daily</h3>
                    <p className="step-body">A new challenge opens with concrete technical requirements and downloadable PDF specification documents.</p>
                  </div>
                  <div className="step-card">
                    <div className="step-number">02</div>
                    <h3 className="step-title">Submit before cutoff</h3>
                    <p className="step-body">Upload your visual solution, paste keyboard-accessible code, or draft technical documentation.</p>
                  </div>
                  <div className="step-card">
                    <div className="step-number">03</div>
                    <h3 className="step-title">Blind community voting</h3>
                    <p className="step-body">Every participant receives 3 votes. Creators cannot vote for their own work, preventing artificial vote inflation.</p>
                  </div>
                  <div className="step-card">
                    <div className="step-number">04</div>
                    <h3 className="step-title">Automatic title resolution</h3>
                    <p className="step-body">Rankings calculate at round close. First place takes the category title and climbs the global leaderboard.</p>
                  </div>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* VIEW 2: CHALLENGES BROWSER */}
        {currentView === 'challenges' && (
          <div className="container page-content">
            <div className="page-header">
              <div>
                <h1 className="page-title">Challenge Archive</h1>
                <p className="page-subtitle">Browse active submission rounds, open voting periods, and completed challenges.</p>
              </div>
              {currentUser?.role === 'ADMIN' && (
                <button 
                  onClick={() => {
                    setChallengeFormData({ id: null, title: '', category_id: categories[0]?.id || 1, description: '', rules: '', status: 'SUBMISSION', deadline_hours: 24, pdf_file: null });
                    setShowChallengeForm(true);
                  }}
                  className="btn btn-primary"
                >
                  <Plus size={16} />
                  Create New Challenge
                </button>
              )}
            </div>

            <div className="filter-bar">
              <div className="filter-group">
                <span className="filter-label">Categories:</span>
                <span className="badge">All</span>
                {categories.map(c => (
                  <span key={c.id} className="badge" style={{ borderColor: c.color, color: c.color }}>
                    {c.name}
                  </span>
                ))}
              </div>
            </div>

            <div className="challenges-grid">
              {challenges.map(ch => (
                <div key={ch.id} className="challenge-item-card">
                  <div className="card-top-meta">
                    <span className="badge" style={{ borderColor: ch.category_color, color: ch.category_color }}>
                      {ch.category_name}
                    </span>
                    <span className={`status-pill status-${ch.status.toLowerCase()}`}>
                      {ch.status}
                    </span>
                  </div>

                  <h3 className="challenge-item-title">{ch.title}</h3>
                  <p className="challenge-item-desc">{ch.description}</p>

                  <div className="challenge-item-footer">
                    <span className="sub-count">{ch.submission_count || 0} entries</span>
                    <button 
                      onClick={() => { setActiveChallengeId(ch.id); setCurrentView('challenge-detail'); }}
                      className="btn btn-sm btn-secondary"
                    >
                      View Details
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* VIEW 3: CHALLENGE DETAIL */}
        {currentView === 'challenge-detail' && selectedChallenge && (
          <div className="container page-content">
            <button onClick={() => setCurrentView('challenges')} className="back-link">
              ← Back to all challenges
            </button>

            <div className="challenge-detail-header">
              <div className="detail-meta">
                <span className="badge" style={{ borderColor: selectedChallenge.category_color, color: selectedChallenge.category_color }}>
                  {selectedChallenge.category_name}
                </span>
                <span className={`status-pill status-${selectedChallenge.status.toLowerCase()}`}>
                  Phase: {selectedChallenge.status}
                </span>
                {selectedChallenge.pdf_url && (
                  <a 
                    href={`${API_BASE}${selectedChallenge.pdf_url}`} 
                    target="_blank" 
                    rel="noreferrer" 
                    className="pdf-download-badge"
                  >
                    <FileText size={13} />
                    Attached Brief (PDF)
                  </a>
                )}
              </div>

              <h1 className="page-title">{selectedChallenge.title}</h1>
              <p className="challenge-long-desc">{selectedChallenge.description}</p>

              <div className="rules-box">
                <strong>Mandatory Rules & Constraints:</strong>
                <p>{selectedChallenge.rules}</p>
              </div>

              <div className="detail-action-bar">
                {selectedChallenge.status === 'SUBMISSION' && (
                  <button onClick={() => setShowSubmitModal(true)} className="btn btn-primary">
                    <Plus size={16} />
                    Submit Your Entry
                  </button>
                )}

                {selectedChallenge.status === 'VOTING' && (
                  <div className="voting-indicator-box">
                    <span>Votes remaining this round: <strong>{myVotes.remaining} of 3</strong></span>
                    <span className="voting-hint">Click Vote below any entry to support it. You cannot vote for yourself.</span>
                  </div>
                )}

                {currentUser?.role === 'ADMIN' && (
                  <div className="admin-phase-control">
                    <span className="admin-ctrl-label">Admin Phase Control:</span>
                    {selectedChallenge.status === 'SUBMISSION' && (
                      <button 
                        onClick={() => handleAdvanceStatus(selectedChallenge.id, 'VOTING')}
                        className="btn btn-sm btn-secondary"
                      >
                        Advance to Voting Phase
                      </button>
                    )}
                    {selectedChallenge.status === 'VOTING' && (
                      <button 
                        onClick={() => handleAdvanceStatus(selectedChallenge.id, 'COMPLETED')}
                        className="btn btn-sm btn-primary"
                      >
                        Close & Award Points
                      </button>
                    )}
                  </div>
                )}
              </div>
            </div>

            <div className="submissions-section">
              <div className="section-header-row">
                <h2 className="section-title">Submitted Entries ({selectedChallenge.submissions?.length || 0})</h2>
                {selectedChallenge.status === 'VOTING' && (
                  <span className="anon-hint">Voting is open to all community members.</span>
                )}
              </div>

              {selectedChallenge.submissions?.length === 0 ? (
                <div className="empty-state">
                  <p>No entries submitted yet. Be the first to submit for this challenge!</p>
                </div>
              ) : (
                <div className="entries-grid">
                  {selectedChallenge.submissions?.map(sub => {
                    const isVoted = myVotes.voted_ids.includes(sub.id);
                    const isOwner = currentUser?.id === sub.user_id;

                    return (
                      <div key={sub.id} className={`entry-card ${isVoted ? 'entry-card-voted' : ''}`}>
                        <div className="entry-card-header">
                          <div>
                            <span className="entry-author">@{sub.author_username}</span>
                            <h4 className="entry-title">{sub.title}</h4>
                          </div>
                          {sub.rank && (
                            <span className="rank-badge">Rank #{sub.rank}</span>
                          )}
                        </div>

                        <p className="entry-description">{sub.description}</p>

                        {sub.media_url ? (
                          <div className="entry-image-preview">
                            <img src={`${API_BASE}${sub.media_url}`} alt={sub.title} />
                          </div>
                        ) : sub.code_content ? (
                          <div className="entry-preview-box">
                            <code>{sub.code_content.substring(0, 140)}...</code>
                          </div>
                        ) : null}

                        <div className="entry-card-footer">
                          <div className="entry-votes">
                            <Award size={15} className="vote-icon" />
                            <span><strong>{sub.votes}</strong> votes</span>
                          </div>

                          <div className="entry-actions-row">
                            <button 
                              onClick={() => openSubmissionModal(sub)} 
                              className="btn btn-sm btn-secondary"
                              title="View details and comments"
                            >
                              <MessageSquare size={13} />
                              Discussion
                            </button>

                            {selectedChallenge.status === 'VOTING' && (
                              <button 
                                onClick={() => handleVote(sub.id)} 
                                disabled={isOwner}
                                className={`btn btn-sm ${isVoted ? 'btn-primary' : 'btn-secondary'}`}
                                title={isOwner ? "You cannot vote for your own entry" : "Vote"}
                              >
                                <ThumbsUp size={13} />
                                {isOwner ? 'Your Entry' : isVoted ? 'Voted' : 'Vote'}
                              </button>
                            )}

                            {(isOwner || currentUser?.role === 'ADMIN') && (
                              <button 
                                onClick={() => handleDeleteSubmission(sub.id)}
                                className="btn btn-sm btn-danger-icon"
                                title="Delete submission"
                              >
                                <Trash2 size={13} />
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        )}

        {/* VIEW 4: LEADERBOARD */}
        {currentView === 'leaderboard' && (
          <div className="container page-content">
            <div className="page-header">
              <div>
                <h1 className="page-title">Global Leaderboard</h1>
                <p className="page-subtitle">Rankings based strictly on verified challenge placements and title defenses.</p>
              </div>
            </div>

            <div className="leaderboard-table-card">
              <table className="data-table">
                <thead>
                  <tr>
                    <th style={{ width: '60px' }}>Rank</th>
                    <th>Creator</th>
                    <th>Role</th>
                    <th>Points</th>
                    <th>Current Streak</th>
                    <th>Wins</th>
                  </tr>
                </thead>
                <tbody>
                  {leaderboard.map((u, idx) => (
                    <tr key={u.id} className={u.id === currentUser?.id ? 'row-highlight' : ''}>
                      <td><strong>#{idx + 1}</strong></td>
                      <td>
                        <div className="user-cell">
                          <div className="table-avatar">
                            {u.avatar_url ? (
                              <img src={`${API_BASE}${u.avatar_url}`} alt={u.username} />
                            ) : (
                              u.username.substring(0, 2).toUpperCase()
                            )}
                          </div>
                          <div>
                            <div className="table-username">@{u.username}</div>
                            <div className="table-bio">{u.bio || 'Community Creator'}</div>
                          </div>
                        </div>
                      </td>
                      <td>
                        <span className={`badge ${u.role === 'ADMIN' ? 'badge-admin' : ''}`}>
                          {u.role}
                        </span>
                      </td>
                      <td><strong>{u.points} pts</strong></td>
                      <td>{u.streak} days</td>
                      <td>{u.wins}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* VIEW 5: USER PROFILE */}
        {currentView === 'profile' && currentUser && (
          <div className="container page-content">
            <div className="profile-container">
              <div className="profile-header-card">
                <div className="profile-avatar-wrap">
                  <div className="large-avatar">
                    {currentUser.avatar_url ? (
                      <img src={`${API_BASE}${currentUser.avatar_url}`} alt={currentUser.username} />
                    ) : (
                      currentUser.username.substring(0, 2).toUpperCase()
                    )}
                  </div>
                  
                  <div className="avatar-upload-control">
                    <label className="btn btn-sm btn-secondary file-upload-btn">
                      <Upload size={13} />
                      Change Avatar
                      <input 
                        type="file" 
                        accept=".jpg,.jpeg,.png,.webp" 
                        onChange={handleAvatarUpload} 
                        style={{ display: 'none' }} 
                      />
                    </label>
                    <span className="file-hint">JPG, PNG, WEBP · Max 2MB</span>
                  </div>

                  {avatarError && <div className="form-error-alert">{avatarError}</div>}
                  {avatarSuccess && <div className="form-success-alert">{avatarSuccess}</div>}
                </div>

                <div className="profile-info-wrap">
                  <div className="profile-role-tag">{currentUser.role}</div>
                  <h1 className="profile-name">@{currentUser.username}</h1>
                  <p className="profile-email">{currentUser.email}</p>
                  <p className="profile-bio-text">{currentUser.bio}</p>

                  <div className="profile-stats-row">
                    <div className="profile-stat-box">
                      <span className="stat-num">{currentUser.points}</span>
                      <span className="stat-lbl">Points</span>
                    </div>
                    <div className="profile-stat-box">
                      <span className="stat-num">{currentUser.wins}</span>
                      <span className="stat-lbl">Wins</span>
                    </div>
                    <div className="profile-stat-box">
                      <span className="stat-num">{currentUser.streak}</span>
                      <span className="stat-lbl">Daily Streak</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* VIEW 6: ADMIN PORTAL */}
        {currentView === 'admin' && currentUser?.role === 'ADMIN' && (
          <div className="container page-content">
            <div className="page-header">
              <div>
                <h1 className="page-title">Admin Management Portal</h1>
                <p className="page-subtitle">Full administrative oversight: Challenge CRUD, Category CRUD, Reports Moderation, and User Roles.</p>
              </div>
            </div>

            <div className="admin-tabs-bar">
              <button 
                onClick={() => setAdminTab('overview')} 
                className={`admin-tab-btn ${adminTab === 'overview' ? 'active' : ''}`}
              >
                <BarChart3 size={15} /> Overview & Analytics
              </button>
              <button 
                onClick={() => setAdminTab('challenges')} 
                className={`admin-tab-btn ${adminTab === 'challenges' ? 'active' : ''}`}
              >
                <Layers size={15} /> Challenge Management (CRUD)
              </button>
              <button 
                onClick={() => setAdminTab('categories')} 
                className={`admin-tab-btn ${adminTab === 'categories' ? 'active' : ''}`}
              >
                <PenTool size={15} /> Category Management (CRUD)
              </button>
              <button 
                onClick={() => setAdminTab('reports')} 
                className={`admin-tab-btn ${adminTab === 'reports' ? 'active' : ''}`}
              >
                <Flag size={15} /> Moderation Reports ({adminStats?.pending_reports || 0})
              </button>
              <button 
                onClick={() => setAdminTab('users')} 
                className={`admin-tab-btn ${adminTab === 'users' ? 'active' : ''}`}
              >
                <Users size={15} /> User Privilege Roles
              </button>
            </div>

            {adminTab === 'overview' && adminStats && (
              <div className="admin-panel-content">
                <div className="stats-kpi-grid">
                  <div className="kpi-card">
                    <span className="kpi-label">Total Users</span>
                    <span className="kpi-value">{adminStats.total_users}</span>
                  </div>
                  <div className="kpi-card">
                    <span className="kpi-label">Active Challenges</span>
                    <span className="kpi-value">{adminStats.active_challenges}</span>
                  </div>
                  <div className="kpi-card">
                    <span className="kpi-label">Submissions Logged</span>
                    <span className="kpi-value">{adminStats.total_submissions}</span>
                  </div>
                  <div className="kpi-card">
                    <span className="kpi-label">Pending Reports</span>
                    <span className="kpi-value">{adminStats.pending_reports}</span>
                  </div>
                </div>
              </div>
            )}

            {adminTab === 'challenges' && (
              <div className="admin-panel-content">
                <div className="admin-section-actions">
                  <button 
                    onClick={() => {
                      setChallengeFormData({ id: null, title: '', category_id: categories[0]?.id || 1, description: '', rules: '', status: 'SUBMISSION', deadline_hours: 24, pdf_file: null });
                      setShowChallengeForm(true);
                    }}
                    className="btn btn-primary btn-sm"
                  >
                    <Plus size={14} /> Add New Challenge
                  </button>
                </div>

                <div className="table-card">
                  <table className="data-table">
                    <thead>
                      <tr>
                        <th>Title</th>
                        <th>Category</th>
                        <th>Status</th>
                        <th>Brief PDF</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {challenges.map(ch => (
                        <tr key={ch.id}>
                          <td><strong>{ch.title}</strong></td>
                          <td>{ch.category_name}</td>
                          <td><span className={`status-pill status-${ch.status.toLowerCase()}`}>{ch.status}</span></td>
                          <td>
                            {ch.pdf_url ? (
                              <a href={`${API_BASE}${ch.pdf_url}`} target="_blank" rel="noreferrer" className="link-text">
                                View Brief
                              </a>
                            ) : 'None'}
                          </td>
                          <td>
                            <div className="action-btns-group">
                              <button 
                                onClick={() => {
                                  setChallengeFormData({
                                    id: ch.id,
                                    title: ch.title,
                                    category_id: ch.category_id,
                                    description: ch.description,
                                    rules: ch.rules,
                                    status: ch.status,
                                    deadline_hours: ch.deadline_hours,
                                    pdf_file: null
                                  });
                                  setShowChallengeForm(true);
                                }}
                                className="btn btn-sm btn-secondary"
                              >
                                Edit
                              </button>
                              <button 
                                onClick={() => handleDeleteChallenge(ch.id)}
                                className="btn btn-sm btn-danger"
                              >
                                Delete
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {adminTab === 'categories' && (
              <div className="admin-panel-content">
                <div className="admin-section-actions">
                  <button 
                    onClick={() => {
                      setCategoryFormData({ id: null, name: '', description: '', color: '#2563eb' });
                      setShowCategoryModal(true);
                    }}
                    className="btn btn-primary btn-sm"
                  >
                    <Plus size={14} /> Add Category
                  </button>
                </div>

                <div className="table-card">
                  <table className="data-table">
                    <thead>
                      <tr>
                        <th>Color</th>
                        <th>Name</th>
                        <th>Description</th>
                        <th>Challenges</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {categories.map(c => (
                        <tr key={c.id}>
                          <td>
                            <div style={{ width: '20px', height: '20px', borderRadius: '4px', backgroundColor: c.color }} />
                          </td>
                          <td><strong>{c.name}</strong></td>
                          <td>{c.description}</td>
                          <td>{c.challenge_count || 0}</td>
                          <td>
                            <div className="action-btns-group">
                              <button 
                                onClick={() => {
                                  setCategoryFormData({ id: c.id, name: c.name, description: c.description, color: c.color });
                                  setShowCategoryModal(true);
                                }}
                                className="btn btn-sm btn-secondary"
                              >
                                Edit
                              </button>
                              <button 
                                onClick={() => handleDeleteCategory(c.id)}
                                className="btn btn-sm btn-danger"
                              >
                                Delete
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {adminTab === 'reports' && (
              <div className="admin-panel-content">
                <div className="table-card">
                  <table className="data-table">
                    <thead>
                      <tr>
                        <th>Reported Submission</th>
                        <th>Reported By</th>
                        <th>Reason</th>
                        <th>Status</th>
                        <th>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {adminReports.length === 0 ? (
                        <tr><td colSpan="5">No reports in queue.</td></tr>
                      ) : (
                        adminReports.map(r => (
                          <tr key={r.id}>
                            <td>
                              <strong>{r.submission_title}</strong><br />
                              <span className="text-subtle">Author: @{r.author_name}</span>
                            </td>
                            <td>@{r.reporter_name}</td>
                            <td>
                              <strong>{r.reason}</strong><br />
                              <span className="text-subtle">{r.details}</span>
                            </td>
                            <td>
                              <span className={`status-pill status-${r.status.toLowerCase()}`}>{r.status}</span>
                            </td>
                            <td>
                              {r.status === 'PENDING' ? (
                                <div className="action-btns-group">
                                  <button 
                                    onClick={() => handleResolveReport(r.id, 'REMOVE_SUBMISSION')}
                                    className="btn btn-sm btn-danger"
                                  >
                                    Remove Entry
                                  </button>
                                  <button 
                                    onClick={() => handleResolveReport(r.id, 'DISMISS')}
                                    className="btn btn-sm btn-secondary"
                                  >
                                    Dismiss
                                  </button>
                                </div>
                              ) : (
                                <span className="text-subtle">Resolved</span>
                              )}
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {adminTab === 'users' && (
              <div className="admin-panel-content">
                <div className="table-card">
                  <table className="data-table">
                    <thead>
                      <tr>
                        <th>User</th>
                        <th>Email</th>
                        <th>Current Role</th>
                        <th>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {adminUsers.map(u => (
                        <tr key={u.id}>
                          <td><strong>@{u.username}</strong></td>
                          <td>{u.email}</td>
                          <td>
                            <span className={`badge ${u.role === 'ADMIN' ? 'badge-admin' : ''}`}>
                              {u.role}
                            </span>
                          </td>
                          <td>
                            <button 
                              onClick={() => handleToggleUserRole(u.id, u.role)}
                              className="btn btn-sm btn-secondary"
                            >
                              Toggle Role to {u.role === 'ADMIN' ? 'USER' : 'ADMIN'}
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        )}
      </main>

      {/* MODAL 1: SUBMISSION DETAIL & COMMENTS */}
      {activeSubmissionModal && (
        <div className="modal-backdrop" onClick={() => setActiveSubmissionModal(null)}>
          <div className="modal-content modal-lg" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <div>
                <span className="entry-author">@{activeSubmissionModal.author_username}</span>
                <h3 className="modal-title">{activeSubmissionModal.title}</h3>
              </div>
              <button onClick={() => setActiveSubmissionModal(null)} className="close-btn"><X size={18} /></button>
            </div>

            <div className="modal-body">
              <p className="submission-modal-desc">{activeSubmissionModal.description}</p>
              
              {activeSubmissionModal.media_url ? (
                <div className="modal-image-preview">
                  <img src={`${API_BASE}${activeSubmissionModal.media_url}`} alt={activeSubmissionModal.title} />
                </div>
              ) : activeSubmissionModal.code_content ? (
                <div className="modal-code-preview">
                  <pre><code>{activeSubmissionModal.code_content}</code></pre>
                </div>
              ) : null}

              <div className="submission-meta-bar">
                <span>Votes: <strong>{activeSubmissionModal.votes}</strong></span>
                <button 
                  onClick={() => setShowReportModal(activeSubmissionModal)}
                  className="btn btn-sm btn-outline text-danger"
                >
                  <Flag size={13} /> Report Entry
                </button>
              </div>

              <div className="comments-container">
                <h4 className="comments-heading">Feedback & Discussion ({comments.length})</h4>

                <form onSubmit={handleAddComment} className="comment-form">
                  <textarea 
                    value={newComment} 
                    onChange={e => setNewComment(e.target.value)} 
                    placeholder="Write constructive peer feedback..."
                    rows={2}
                    className="form-textarea"
                  />
                  <div className="comment-submit-row">
                    <button type="submit" className="btn btn-sm btn-primary">Post Comment</button>
                  </div>
                </form>

                <div className="comments-list">
                  {comments.map(c => {
                    const isOwnComment = currentUser?.id === c.user_id;
                    return (
                      <div key={c.id} className="comment-item">
                        <div className="comment-header">
                          <span className="comment-author">@{c.username}</span>
                          <div className="comment-actions">
                            {isOwnComment && editingCommentId !== c.id && (
                              <button onClick={() => { setEditingCommentId(c.id); setEditCommentText(c.content); }} className="link-action">
                                Edit
                              </button>
                            )}
                            {(isOwnComment || currentUser?.role === 'ADMIN') && (
                              <button onClick={() => handleDeleteComment(c.id)} className="link-action link-danger">
                                Delete
                              </button>
                            )}
                          </div>
                        </div>

                        {editingCommentId === c.id ? (
                          <div className="edit-comment-box">
                            <input 
                              type="text" 
                              value={editCommentText} 
                              onChange={e => setEditCommentText(e.target.value)} 
                              className="form-input"
                            />
                            <div className="edit-comment-btns">
                              <button onClick={() => handleEditComment(c.id)} className="btn btn-sm btn-primary">Save</button>
                              <button onClick={() => setEditingCommentId(null)} className="btn btn-sm btn-secondary">Cancel</button>
                            </div>
                          </div>
                        ) : (
                          <p className="comment-text">{c.content}</p>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* MODAL 2: SUBMIT ENTRY */}
      {showSubmitModal && (
        <div className="modal-backdrop" onClick={() => setShowSubmitModal(false)}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h3 className="modal-title">Submit Your Entry</h3>
              <button onClick={() => setShowSubmitModal(false)} className="close-btn"><X size={18} /></button>
            </div>

            <form onSubmit={handleSubmitEntry} className="modal-body form-body">
              <div className="form-group">
                <label className="form-label">Title</label>
                <input 
                  type="text" 
                  value={submitForm.title} 
                  onChange={e => setSubmitForm({ ...submitForm, title: e.target.value })} 
                  className="form-input" 
                  placeholder="e.g. Minimalist Transit Display"
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Description & Rationale</label>
                <textarea 
                  value={submitForm.description} 
                  onChange={e => setSubmitForm({ ...submitForm, description: e.target.value })} 
                  className="form-textarea" 
                  placeholder="Describe your design choices or technical trade-offs..."
                  rows={3}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Submission Image (JPG, PNG, WEBP · Max 5MB)</label>
                <input 
                  type="file" 
                  accept=".jpg,.jpeg,.png,.webp" 
                  onChange={handleSubmissionFileChange} 
                  className="form-file-input"
                />
                {submitFileError && <div className="form-error-alert">{submitFileError}</div>}
              </div>

              <div className="form-group">
                <label className="form-label">Code Snippet (optional)</label>
                <textarea 
                  value={submitForm.code_content} 
                  onChange={e => setSubmitForm({ ...submitForm, code_content: e.target.value })} 
                  className="form-textarea code-font" 
                  placeholder="Paste frontend snippet or markup if applicable..."
                  rows={3}
                />
              </div>

              <div className="modal-footer">
                <button type="button" onClick={() => setShowSubmitModal(false)} className="btn btn-secondary">
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  Publish Submission
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 3: REPORT SUBMISSION */}
      {showReportModal && (
        <div className="modal-backdrop" onClick={() => setShowReportModal(null)}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h3 className="modal-title">Report Submission</h3>
              <button onClick={() => setShowReportModal(null)} className="close-btn"><X size={18} /></button>
            </div>

            <form onSubmit={handleSubmitReport} className="modal-body form-body">
              <p className="text-subtle">Submit an issue report regarding: <strong>{showReportModal.title}</strong></p>

              <div className="form-group">
                <label className="form-label">Reason</label>
                <select 
                  value={reportReason} 
                  onChange={e => setReportReason(e.target.value)} 
                  className="form-input"
                >
                  <option value="Plagiarism / Template Reuse">Plagiarism / Unattributed Template</option>
                  <option value="Violates Challenge Rules">Violates Technical Constraints</option>
                  <option value="Offensive / Inappropriate Content">Inappropriate Content</option>
                  <option value="Spam / Off-Topic">Spam or Irrelevant</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Details / Evidence</label>
                <textarea 
                  value={reportDetails} 
                  onChange={e => setReportDetails(e.target.value)} 
                  className="form-textarea" 
                  placeholder="Provide context or links to original work..."
                  rows={3}
                />
              </div>

              <div className="modal-footer">
                <button type="button" onClick={() => setShowReportModal(null)} className="btn btn-secondary">Cancel</button>
                <button type="submit" className="btn btn-danger">Submit Report</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 4: ADMIN CHALLENGE FORM */}
      {showChallengeForm && (
        <div className="modal-backdrop" onClick={() => setShowChallengeForm(false)}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h3 className="modal-title">{challengeFormData.id ? 'Edit Challenge' : 'Create New Challenge'}</h3>
              <button onClick={() => setShowChallengeForm(false)} className="close-btn"><X size={18} /></button>
            </div>

            <form onSubmit={handleSaveChallenge} className="modal-body form-body">
              <div className="form-group">
                <label className="form-label">Title</label>
                <input 
                  type="text" 
                  value={challengeFormData.title} 
                  onChange={e => setChallengeFormData({ ...challengeFormData, title: e.target.value })} 
                  className="form-input" 
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Category</label>
                <select 
                  value={challengeFormData.category_id} 
                  onChange={e => setChallengeFormData({ ...challengeFormData, category_id: e.target.value })} 
                  className="form-input"
                >
                  {categories.map(c => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Description</label>
                <textarea 
                  value={challengeFormData.description} 
                  onChange={e => setChallengeFormData({ ...challengeFormData, description: e.target.value })} 
                  className="form-textarea" 
                  rows={3} 
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Rules & Constraints</label>
                <textarea 
                  value={challengeFormData.rules} 
                  onChange={e => setChallengeFormData({ ...challengeFormData, rules: e.target.value })} 
                  className="form-textarea" 
                  rows={2} 
                />
              </div>

              <div className="form-group">
                <label className="form-label">Technical Brief Document (PDF only · Max 10MB)</label>
                <input 
                  type="file" 
                  accept=".pdf" 
                  onChange={handlePdfFileChange} 
                  className="form-file-input"
                />
                {pdfFileError && <div className="form-error-alert">{pdfFileError}</div>}
              </div>

              <div className="form-group">
                <label className="form-label">Initial Status</label>
                <select 
                  value={challengeFormData.status} 
                  onChange={e => setChallengeFormData({ ...challengeFormData, status: e.target.value })} 
                  className="form-input"
                >
                  <option value="SUBMISSION">SUBMISSION (Open for entries)</option>
                  <option value="VOTING">VOTING (Voting active)</option>
                  <option value="COMPLETED">COMPLETED (Archived & scored)</option>
                </select>
              </div>

              <div className="modal-footer">
                <button type="button" onClick={() => setShowChallengeForm(false)} className="btn btn-secondary">Cancel</button>
                <button type="submit" className="btn btn-primary">Save Challenge</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 5: ADMIN CATEGORY FORM */}
      {showCategoryModal && (
        <div className="modal-backdrop" onClick={() => setShowCategoryModal(false)}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h3 className="modal-title">{categoryFormData.id ? 'Edit Category' : 'Create Category'}</h3>
              <button onClick={() => setShowCategoryModal(false)} className="close-btn"><X size={18} /></button>
            </div>

            <form onSubmit={handleSaveCategory} className="modal-body form-body">
              <div className="form-group">
                <label className="form-label">Name</label>
                <input 
                  type="text" 
                  value={categoryFormData.name} 
                  onChange={e => setCategoryFormData({ ...categoryFormData, name: e.target.value })} 
                  className="form-input" 
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Description</label>
                <textarea 
                  value={categoryFormData.description} 
                  onChange={e => setCategoryFormData({ ...categoryFormData, description: e.target.value })} 
                  className="form-textarea" 
                  rows={2}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Accent Color Code</label>
                <input 
                  type="color" 
                  value={categoryFormData.color} 
                  onChange={e => setCategoryFormData({ ...categoryFormData, color: e.target.value })} 
                  className="form-color-picker"
                />
              </div>

              <div className="modal-footer">
                <button type="button" onClick={() => setShowCategoryModal(false)} className="btn btn-secondary">Cancel</button>
                <button type="submit" className="btn btn-primary">Save Category</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="footer">
        <div className="container footer-content">
          <div className="footer-brand">
            <div className="brand">
              <Shield size={18} className="brand-icon" />
              <span className="brand-name">SkillArena</span>
            </div>
            <p className="footer-tagline">
              A structured daily creative challenge platform. Built with React, Python, and MySQL.
            </p>
          </div>

          <div className="footer-links">
            <div className="footer-column">
              <div className="footer-col-title">Navigation</div>
              <button onClick={() => setCurrentView('home')} className="footer-link-btn">Home</button>
              <button onClick={() => setCurrentView('challenges')} className="footer-link-btn">Challenges</button>
              <button onClick={() => setCurrentView('leaderboard')} className="footer-link-btn">Leaderboard</button>
              <button onClick={() => { setCurrentView('auth'); setAuthMode('login'); }} className="footer-link-btn">Login / Register</button>
            </div>
            <div className="footer-column">
              <div className="footer-col-title">Guidelines</div>
              <span className="footer-text">4+ CRUD Operations</span>
              <span className="footer-text">User & Admin Roles</span>
              <span className="footer-text">Image & PDF Uploads</span>
            </div>
          </div>
        </div>

        <div className="container footer-bottom">
          <p>© 2026 SkillArena. Open source academic project.</p>
        </div>
      </footer>
    </div>
  );
}
