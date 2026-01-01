import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";
import Courses from "./pages/Courses";
import PrivateRoute from "./components/PrivateRoute";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        <Route path="/dashboard" element={
          <PrivateRoute><Dashboard /></PrivateRoute>
        }/>

        <Route path="/profile" element={
          <PrivateRoute><Profile /></PrivateRoute>
        }/>

        <Route path="/courses" element={
          <PrivateRoute><Courses /></PrivateRoute>
        }/>
      </Routes>
    </BrowserRouter>
  );
}

export default App;