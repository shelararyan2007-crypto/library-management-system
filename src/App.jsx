import { Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Books from "./pages/Books";
import Students from "./pages/Students";
import IssueBook from "./pages/IssueBook";
import ReturnBook from "./pages/ReturnBook";
import Reports from "./pages/Reports";

import ProtectedRoute from "./components/ProtectedRoute";


function App() {

  return (

    <Routes>

      {/* Default */}

      <Route
        path="/"
        element={<Navigate to="/login" />}
      />


      {/* Login */}

      <Route
        path="/login"
        element={<Login />}
      />


      {/* Protected Pages */}

      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />


      <Route
        path="/books"
        element={
          <ProtectedRoute>
            <Books />
          </ProtectedRoute>
        }
      />


      <Route
        path="/students"
        element={
          <ProtectedRoute>
            <Students />
          </ProtectedRoute>
        }
      />


      <Route
        path="/issue-book"
        element={
          <ProtectedRoute>
            <IssueBook />
          </ProtectedRoute>
        }
      />


      <Route
        path="/return-book"
        element={
          <ProtectedRoute>
            <ReturnBook />
          </ProtectedRoute>
        }
      />


      <Route
        path="/reports"
        element={
          <ProtectedRoute>
            <Reports />
          </ProtectedRoute>
        }
      />

    </Routes>

  );

}


export default App;
