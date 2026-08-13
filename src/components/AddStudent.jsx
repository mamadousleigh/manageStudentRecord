import React, { useContext, useState } from "react";
import { GlobalContext } from "../Context/GlobalState";

const AddStudent = () => {
  const { students, addStudent } = useContext(GlobalContext);
  const [name, setName] = useState("");
  const [id, setID] = useState("");
  const [department, setDepartment] = useState("");
  const [level, setLevel] = useState(0);
  const [gender, setGender] = useState("");

  // actions
  const handleName = (e) => {
    setName(e.target.value);
  };
  const handleId = (e) => {
    setID(e.target.value);
  };
  const handleDepartment = (e) => {
    setDepartment(e.target.value);
  };
  const handleLevel = (e) => {
    setLevel(e.target.value);
  };
  const handleGender = (e) => {
    setGender(e.target.value);
  };
  // form submit

  const onSubmit = (e) => {
    e.preventDefault();

    if ((name && level && department && id).trim() === "") return;

    const newStudent = {
      id: ` UTG${id}`,
      department,
      name,
      level,
      gender,
    };
    addStudent(newStudent);
    setDepartment("");
    setName("");
    setID("");
    setLevel("");
    setGender("");
  };

  return (
    <div className="bg-gray-100 p-2 rounded-lg shadow-lg w-full mt-4 border border-gray-400">
      <h2 className="text-2xl capitalize font-bold">add new student</h2>
      <div>
        <form className="flex flex-col w-full  " onSubmit={onSubmit}>
          <input
            onChange={handleName}
            value={name}
            className="bg-white p-2 my-2 rounded-lg shadow capitalize w-full border border-gray-200 outline-0"
            type="text"
            placeholder="full name"
          />
          <input
            onChange={handleId}
            value={id}
            className="bg-white p-2 my-2 rounded-lg shadow capitalize w-full border border-gray-200 outline-0"
            type="text"
            placeholder="student ID"
          />
          <input
            onChange={handleDepartment}
            value={department}
            className="bg-white p-2 my-2 rounded-lg shadow capitalize w-full border border-gray-200 outline-0"
            type="text"
            placeholder="department"
          />
          <input
            onChange={handleLevel}
            value={level}
            className="bg-white p-2 my-2 rounded-lg shadow capitalize w-full border border-gray-200 outline-0"
            type="number"
            placeholder="level"
          />
          <input
            onChange={handleGender}
            value={gender}
            className="bg-white p-2 my-2 rounded-lg shadow capitalize w-full border border-gray-200 outline-0"
            type="text"
            placeholder="gender"
          />

          <div className="flex justify-end">
            <button className="bg-blue-500 text-white p-2 capitalize mt-3 rounded-lg shadow cursor-pointer">
              add student
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddStudent;
