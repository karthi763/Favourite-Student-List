import React, { createContext, useContext, useState } from "react";
import initialStudents from "../data/students";

const StudentContext = createContext();

export function StudentProvider({ children }) {
  const [students, setStudents] = useState(initialStudents);

  function addStudent(student) {
    const newId = students.length > 0 ? Math.max(...students.map((s) => s.id)) + 1 : 1;
    setStudents([...students, { ...student, id: newId }]);
  }

  function editStudent(updatedStudent) {
    setStudents(students.map((s) => (s.id === updatedStudent.id ? updatedStudent : s)));
  }

  function deleteStudent(studentId) {
    setStudents(students.filter((s) => s.id !== studentId));
  }

  return (
    <StudentContext.Provider value={{ students, addStudent, editStudent, deleteStudent }}>
      {children}
    </StudentContext.Provider>
  );
}

export function useStudents() {
  return useContext(StudentContext);
}

export default StudentContext;
