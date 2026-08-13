import React from "react";
import { GlobalProvider } from "./Context/GlobalState";
import Dashboad from "./components/Dashboad";
import AddStudent from "./components/AddStudent";
import StudentTable from "./components/StudentTable";

const App = () => {
  return (
    <div className="flex flex-col items-center px-7 py-7 min-h-screen w-full bg-gray-200">
      <GlobalProvider>
        <h1 className="text-2xl mb-3 uppercase font-bold ">
          school student management
        </h1>
        <div className="w-full mx-auto max-w-5xl">
          <Dashboad />
          <AddStudent />
          <StudentTable />
        </div>
      </GlobalProvider>
    </div>
  );
};

export default App;
