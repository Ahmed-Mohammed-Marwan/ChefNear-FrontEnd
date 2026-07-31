import { lazy, Suspense } from 'react';
import { createBrowserRouter } from 'react-router-dom';

// Lazy loading للصفحة من مجلد الـ features
const App = lazy(() => import('../../App'));
const LoginPage = lazy(() => import('../../features/auth/pages/LoginPage'));
const RegistrationPage = lazy(() => import('../../features/auth/pages/RegistrationPage'));

export const router = createBrowserRouter([
    {
    index: true,
    element: (
      <Suspense fallback={<div>جاري التحميل...</div>}>
        <App />
      </Suspense>
    ),
  },{
    path: '/login',
    element: (
      <Suspense fallback={<div>جاري التحميل...</div>}>
        <LoginPage />
      </Suspense>
    ),
  },{path:"/register", element: (
      <Suspense fallback={<div>جاري التحميل...</div>}>
        <RegistrationPage />
      </Suspense>
    )
  },{path:'*', element: (
      <Suspense fallback={<div>جاري التحميل...</div>}>
        <div>الصفحة غير موجودة</div>
      </Suspense>
    )},
]);