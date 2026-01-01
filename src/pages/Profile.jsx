import { useState, useEffect } from "react";
import { auth, db } from "../firebase/firebaseConfig";
import { doc, getDoc, updateDoc } from "firebase/firestore";
import "../profile.css";

function Profile() {
  const [name, setName] = useState("");

  useEffect(() => {
    const fetch = async () => {
      const snap = await getDoc(doc(db, "students", auth.currentUser.uid));
      setName(snap.data().name);
    };
    fetch();
  }, []);

  const updateProfile = async () => {
    await updateDoc(doc(db, "students", auth.currentUser.uid), { name });
    alert("Profile Updated");
  };

  return (
    <div className="profile">
      <h2>Profile</h2>
      <input value={name} onChange={e => setName(e.target.value)} />
      <button onClick={updateProfile}>Update Profile</button>
    </div>
  );
}

export default Profile;