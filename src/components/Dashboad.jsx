import React from "react";
import { useContext } from "react";
import { GlobalContext } from "../Context/GlobalState";

const Dashboad = () => {
  const { students } = useContext(GlobalContext);

  const totalStudent = students.length;
  const maleStudent = students.filter(
    (student) => student.gender === "male",
  ).length;
  const femaleStudent = students.filter(
    (student) => student.gender === "female",
  ).length;
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 bg-gray-100 p-5 rounded-lg shadow capitalize gap-3">
      <div className="bg-white rounded-lg shadow p-2 mx-4 flex flex-col items-center ">
        <h2>total Student</h2>
        <p>{totalStudent}</p>
      </div>
      <div className="bg-white rounded-lg shadow p-2 mx-4 flex flex-col items-center">
        <h2>male Student</h2>
        <p>{maleStudent}</p>
      </div>
      <div className="bg-white rounded-lg shadow p-2 mx-4 flex flex-col items-center">
        <h2>female Student</h2>
        <p>{femaleStudent}</p>
      </div>
    </div>
  );
};

export default Dashboad;
