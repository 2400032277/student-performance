import { useState } from "react";
import StudentForm from "./StudentForm";
import StudentTable from "./StudentTable";

function AdminDashboard() {
  const [students, setStudents] = useState([]);

  const addStudent = (student) => {
    setStudents([...students, student]);
  };
  const calculateAverage = (student) => {
  const total = 
    Number(student.math) + 
    Number(student.science) + 
    Number(student.english);

  return (total / 3).toFixed(2);
};

  return (
    <div>
      <h1>Admin Dashboard</h1>
      <StudentForm addStudent={addStudent} />
      <StudentTable students={students} />
    </div>
  );
}

export default AdminDashboard;