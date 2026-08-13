import { createContext, Children, useReducer, useEffect } from "react";
import AppReducer from "./AppReducer";
const initialStudents = {
  students: JSON.parse(localStorage.getItem("students")) || [],
};

export const GlobalContext = createContext(initialStudents);

// providers
export const GlobalProvider = ({ children }) => {
  const [state, dispatch] = useReducer(AppReducer, initialStudents);

  // states
  const deleteStudent = (id) => {
    dispatch({
      type: "DELETE_STUDENT",
      payload: id,
    });
  };
  const addStudent = (student) => {
    dispatch({
      type: "ADD_STUDENT",
      payload: student,
    });
  };

  useEffect(() => {
    localStorage.setItem("students", JSON.stringify(state.students));
  }, [state.students]);

  return (
    <GlobalContext.Provider
      value={{ students: state.students, deleteStudent, addStudent }}
    >
      {children}
    </GlobalContext.Provider>
  );
};
