import "./App.css";
import { AuthProvider } from "./contexts/AuthContext";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { PublicLayout } from "./layouts/PublicLayout";
import { LoginPage } from "./pages/public/Auth/LoginPage";
import { RegisterPage } from "./pages/public/Auth/RegisterPage";
import { ProtectedRoute } from "./routes/ProtectedRoute";
import { Home } from "./pages/public/Home/Home";
import { EventDetail } from "./pages/public/EventDetail/EventDetail";
import { Toaster } from "react-hot-toast";
import { CreateEventPage } from "./pages/organizer/CreateEvent/CreateEventPage";
import { EventDraft } from "./pages/organizer/EventDraft";

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Toaster position="top-right" reverseOrder={false} />
        <Routes>
          <Route element={<PublicLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/events/:id" element={<EventDetail />} />
            <Route
              path="/organizer/create-event"
              element={<CreateEventPage />}
            />
            <Route path="/organizer/event-draft" element={<EventDraft />} />
            <Route path="/organizer/event-draft/:id" element={<EventDraft />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />

            {/* Protected User Routes */}
            <Route element={<ProtectedRoute />}>
              <Route path="/your-tickets" />
            </Route>
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
