import React, { useContext } from "react";
import { GlobalContext } from "../Context/GlobalState";
import { MdDelete } from "react-icons/md";

const StudentTable = () => {
  const { deleteStudent, students } = useContext(GlobalContext);

  return (
    <div className="mt-4 flex flex-col w-full bg-gray-200 p-3 rounded-xl shadow-2xl border border-gray-400">
      <div className="hidden md:block overflow-x-auto">
        <table className=" w-full border-collapse uppercase">
          <thead className="  ">
            <tr>
              <th className="text-left p-1">id</th>
              <th className="text-left p-1">name</th>
              <th className="text-left p-1">department</th>
              <th className="text-left p-1">level</th>
              <th className="text-left p-1">action</th>
            </tr>
          </thead>
          <tbody>
            {students.map((student) => (
              <tr key={student.id} className="border-b border-gray-400 ">
                <td className="p-2">{student.id}</td>
                <td className="p-2">{student.name}</td>
                <td className="p-2">{student.department}</td>
                <td className="p-2">{student.level}</td>
                <td className="flex justify-center">
                  <button
                    onClick={() => deleteStudent(student.id)}
                    className=" text-2xl hover:text-red-500 hover:transition-all cursor-pointer"
                  >
                    <MdDelete />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
          {/* mobile */}
        </table>
      </div>
      <div className="md:hidden  space-y-3">
        {students.map((student) => (
          <div
            key={student.id}
            className="bg-white p-2 rounded-2xl shadow-2xl capitalize"
          >
            <div>
              <p>
                <span className="font-semibold text-lg">ID:</span>
                {student.id}
              </p>
            </div>
            <div>
              <p>
                <span className="font-semibold text-lg">NAME:</span>
                {student.name}
              </p>
            </div>
            <div>
              <p>
                <span className="font-semibold text-lg">DEPARTMENT:</span>
                {student.department}
              </p>
            </div>
            <div>
              <p>
                <span className="font-semibold text-lg">LEVEL:</span>
                {student.level}
              </p>
            </div>
            <button
              onClick={() => deleteStudent(student.id)}
              className="mt-2 bg-red-500 text-white text-2xl py-2 px-5 rounded-lg shadow cursor-pointer"
            >
              <MdDelete />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StudentTable;
