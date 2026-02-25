import { useState } from "react";

function StudentForm({ addStudent }) {
  const [formData, setFormData] = useState({
    name: "",
    math: "",
    science: "",
    english: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    addStudent(formData);
    setFormData({ name: "", math: "", science: "", english: "" });
  };

  return (
    <form onSubmit={handleSubmit}>
      <input name="name" placeholder="Student Name" onChange={handleChange} value={formData.name} />
      <input name="math" placeholder="Math Marks" onChange={handleChange} value={formData.math} />
      <input name="science" placeholder="Science Marks" onChange={handleChange} value={formData.science} />
      <input name="english" placeholder="English Marks" onChange={handleChange} value={formData.english} />
      <button type="submit">Add Student</button>
    </form>
  );
}

export default StudentForm;