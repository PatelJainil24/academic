import { useCallback, useEffect, useRef, useState } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { SiteFooter, SiteHeader, Toast } from './components/SiteLayout.jsx';
import HomePage from './pages/HomePage.jsx';
import CoursesPage from './pages/CoursesPage.jsx';
import CourseDetailsPage from './pages/CourseDetailsPage.jsx';

function PageShell({ page, showToast, courseSearch, onCourseSearchChange, children }) {
  const skipLink = page === 'home'
    ? ['#main', 'Skip to content']
    : page === 'courses'
      ? ['#catalog', 'Skip to courses']
      : ['#curriculum', 'Skip to curriculum'];

  return (
    <>
      <a className="skip-link" href={skipLink[0]}>{skipLink[1]}</a>
      <SiteHeader activePage={page} onToast={showToast} courseSearch={courseSearch} onCourseSearchChange={onCourseSearchChange} />
      {children}
      <SiteFooter variant={page} onToast={showToast} />
    </>
  );
}

export default function App() {
  const [toastMessage, setToastMessage] = useState('');
  const [courseSearch, setCourseSearch] = useState(() => new URLSearchParams(window.location.search).get('q') ?? '');
  const toastTimer = useRef();
  const location = useLocation();

  const showToast = useCallback((message) => {
    setToastMessage(message);
    window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToastMessage(''), 2800);
  }, []);

  useEffect(() => () => window.clearTimeout(toastTimer.current), []);

  useEffect(() => {
    if (location.hash) {
      document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView();
    } else {
      window.scrollTo(0, 0);
    }
  }, [location.pathname, location.hash]);

  useEffect(() => {
    setCourseSearch(new URLSearchParams(location.search).get('q') ?? '');
  }, [location.search]);

  return (
    <>
      <Routes>
        <Route path="/" element={<PageShell page="home" showToast={showToast} courseSearch={courseSearch} onCourseSearchChange={setCourseSearch}><HomePage showToast={showToast} /></PageShell>} />
        <Route path="/courses" element={<PageShell page="courses" showToast={showToast} courseSearch={courseSearch} onCourseSearchChange={setCourseSearch}><CoursesPage search={courseSearch} setSearch={setCourseSearch} /></PageShell>} />
        <Route path="/course-details" element={<PageShell page="details" showToast={showToast} courseSearch={courseSearch} onCourseSearchChange={setCourseSearch}><CourseDetailsPage /></PageShell>} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <Toast message={toastMessage} />
    </>
  );
}
