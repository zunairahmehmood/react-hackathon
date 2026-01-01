import "../courses.css";

function Courses() {
  return (
    <div className="courses-container">
      <h2 className="courses-title">My Courses</h2>

      <ul className="courses-list">
        <li className="course-item">Web Development</li>
        <li className="course-item">JavaScript Basics</li>
        <li className="course-item">React Fundamentals</li>
      </ul>
    </div>
  );
}

export default Courses;