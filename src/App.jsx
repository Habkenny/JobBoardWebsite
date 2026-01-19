import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "react-hot-toast";
import { ThemeProvider } from "./context/ThemeContext";
import { AuthProvider, useAuth } from "./context/AuthContext";
import { BookmarkProvider } from "./context/BookmarkContext";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import JobDetails from "./pages/JobDetails";
import Bookmarks from "./pages/Bookmarks";
import Login from "./pages/Login";
import AdminDashboard from "./pages/AdminDashboard";
import "./App.css";

const queryClient = new QueryClient();

const ProtectedRoute = ({ children, roles = [] }) => {
  const { user } = useAuth();
  if (!user || (roles.length && !roles.includes(user.role))) {
    return <Navigate to="/" replace />;
  }
  return children;
};

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <BookmarkProvider>
          <QueryClientProvider client={queryClient}>
            <Router basename="/Job-Board-Website">
              <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
                <Navbar />
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/job/:id" element={<JobDetails />} />
                  <Route path="/bookmarks" element={<Bookmarks />} />
                  <Route path="/login" element={<Login />} />
                  <Route
                    path="/admin"
                    element={
                      <ProtectedRoute roles={["admin"]}>
                        <AdminDashboard />
                      </ProtectedRoute>
                    }
                  />
                </Routes>
                <Toaster position="top-right" />
              </div>
            </Router>
          </QueryClientProvider>
        </BookmarkProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
