import {
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import Login from "./pages/Login";

import Dashboard from "./pages/Dashboard";
import BlockDetails from "./pages/BlockDetails";
import EngineersPage from "./pages/EngineersPage";
import EngineerActivityTimeline from "./pages/EngineerActivityTimeline";

import ProtectedRoute from "./components/common/ProtectedRoute";

function App() {
  return (
    <Routes>
      <Route
        path="/"
        element={<Login />}
      />

      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/blocks/:blockId"
        element={
          <ProtectedRoute>
            <BlockDetails />
          </ProtectedRoute>
        }
      />

      <Route
        path="/engineers"
        element={
          <ProtectedRoute>
            <EngineersPage />
          </ProtectedRoute>
        }
      />

      <Route
        path="/engineers/:engineerId/history"
        element={
          <ProtectedRoute>
            <EngineerActivityTimeline />
          </ProtectedRoute>
        }
      />

      <Route
        path="/history"
        element={
          <ProtectedRoute>
            <EngineerActivityTimeline />
          </ProtectedRoute>
        }
      />

      <Route
        path="*"
        element={
          <Navigate to="/" />
        }
      />
    </Routes>
  );
}

export default App;