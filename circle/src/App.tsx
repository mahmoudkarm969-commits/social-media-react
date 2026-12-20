import './App.css'
import { HeroUIProvider } from "@heroui/react";
import MainLayout from './layouts/MainLayout';
import Feed from './pages/Feed';
import Profile from './pages/Profile';
import NotFound from './pages/NotFound';
import AuthLayout from './layouts/AuthLayout';
import Signin from './pages/Signin';
import Signup from './pages/Signup';
import ProtectedRoute from './routes/ProtectedRoute';
import GuestRoute from './routes/GuestRoute';
import { RouterProvider, createBrowserRouter } from 'react-router';
import { ToastProvider } from "@heroui/toast";
import { CounterContextProvider } from './contexts/counterContext';
import AuthContextProvider from './contexts/authContext';
import PostDetails from './pages/PostDetails';

const router = createBrowserRouter([
  {
    path: '',
    element: <MainLayout />, children: [
      { index: true, element: <ProtectedRoute><Feed /></ProtectedRoute> },
      { path: 'profile', element: <ProtectedRoute><Profile /></ProtectedRoute> },
      { path: ":postId", element: <ProtectedRoute><PostDetails /></ProtectedRoute> },
      { path: '*', element: <NotFound /> },
      {
        path: 'auth',
        element: <AuthLayout />,
        children: [
          { path: 'Signin', element: <GuestRoute><Signin /></GuestRoute> },
          { path: 'Signup', element: <GuestRoute><Signup /></GuestRoute> }
        ]
      }
    ]
  },


]);

function App() {

  return (
    <>
      <AuthContextProvider>
        <CounterContextProvider>
          <HeroUIProvider>
            <ToastProvider placement="top-center" />
            <RouterProvider router={router}></RouterProvider>
          </HeroUIProvider >
        </CounterContextProvider>
      </AuthContextProvider>



    </>
  )
}

export default App
