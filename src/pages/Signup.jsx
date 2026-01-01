import { useState } from "react";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";
import { auth, db } from "../firebase/firebaseConfig";
import { useNavigate, Link } from "react-router-dom";
import Swal from "sweetalert2";
import "../auth.css";

function Signup() {
  const [fullName, setFullName] = useState("");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [agree, setAgree] = useState(false);
  const navigate = useNavigate();

  const handleSignup = async () => {
    // ✅ Validation
    if (!agree) {
      Swal.fire({ icon: "warning", title: "You must agree to Terms of Use" });
      return;
    }
    if (password !== confirmPassword) {
      Swal.fire({ icon: "error", title: "Passwords do not match" });
      return;
    }

    // 🔹 Show loading popup
    const loadingPopup = Swal.fire({
      title: "Signing up...",
      allowOutsideClick: false,
      didOpen: () => {
        Swal.showLoading(); // Start the spinner
      }
    });


    
      // 1️⃣ Firebase Auth signup
      const userCred = await createUserWithEmailAndPassword(auth, email, password);

      // 2️⃣ Firestore data save
      await setDoc(doc(db, "students", userCred.user.uid), {
        fullName,
        username,
        email,
        rollNo: "12345",
        semester: "1st",
        course: "Web Development",
        createdAt: new Date()
      });

      // 3️⃣ Close loading manually
      loadingPopup(false);
      Swal.close();

      // 4️⃣ Show success popup
      await Swal.fire({
        icon: "success",
        title: "Signup Successful!",
        showConfirmButton: false,
        timer: 1500
      });

      // 5️⃣ Navigate after popup
      navigate("/dashboard");
      
    
      // ❌ Close loading if error
      Swal.close();

      // ❌ Show error popup
      Swal.fire({
        icon: "error",
        title: "Signup Failed",
        text: error.message
      });
    
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-image"></div>
      <div className="auth-form">
        <h2>Sign Up</h2>
        <input type="text" placeholder="Full Name" onChange={(e) => setFullName(e.target.value)} />
        <input type="text" placeholder="Username" onChange={(e) => setUsername(e.target.value)} />
        <input type="email" placeholder="Email address" onChange={(e) => setEmail(e.target.value)} />
        <input type="password" placeholder="Password" onChange={(e) => setPassword(e.target.value)} />
        <input type="password" placeholder="Confirm Password" onChange={(e) => setConfirmPassword(e.target.value)} />
        <div className="checkbox">
          <input type="checkbox" id="terms" checked={agree} onChange={(e) => setAgree(e.target.checked)} />
          <label htmlFor="terms">I agree to the <span>Terms of Use</span></label>
        </div>
        <button onClick={handleSignup}>Sign Up</button>
        <p>Already have an account? <Link to="/">Sign In</Link></p>
      </div>
    </div>
  );
}

export default Signup;
