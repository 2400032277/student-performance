function StudentTable({ students }) {
  return (
    <table border="1">
      <thead>
        <tr>
          <th>Name</th>
          <th>Math</th>
          <th>Science</th>
          <th>English</th>
        </tr>
      </thead>
      <tbody>
        {students.map((student, index) => (
          <tr key={index}>
            <td>{student.name}</td>
            <td>{student.math}</td>
            <td>{student.science}</td>
            <td>{student.english}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default StudentTable;