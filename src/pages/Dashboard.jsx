import { signOut } from "firebase/auth";
import { auth, db } from "../firebase/firebaseConfig";
import { doc, getDoc } from "firebase/firestore";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../dashboard.css";

function Dashboard() {
  const [student, setStudent] = useState({});
  const navigate = useNavigate();

  useEffect(() => {
    const getData = async () => {
      const ref = doc(db, "students", auth.currentUser.uid);
      const snap = await getDoc(ref);
      setStudent(snap.data());
    };
    getData();
  }, []);

  return (
    <div className="dashboard">
      <div className="header">
        <h1>Student Dashboard</h1>
        <button className="logout-btn">Logout</button>
      </div>

      <div className="cards">
        <div className="card">
          <h3>Name</h3>
          <p>{student.name}</p>
        </div>

        <div className="card">
          <h3>Roll No</h3>
          <p>{student.rollNo}</p>
        </div>

        <div className="card">
          <h3>Course</h3>
          <p>{student.course}</p>
        </div>
      </div>

      <div className="card quick-links">
        <h3>Quick Links</h3>
        <button>Profile</button>
        <button>Courses</button>
      </div>
    </div>

  );
}

export default Dashboard;