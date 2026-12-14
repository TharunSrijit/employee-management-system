import {BrowserRouter, Routes, Route} from "react-router-dom";
import Login from "./pages/login";
import Dashboard from "./pages/dashboard";
import DepartmentList from "./pages/departmentList";
import EmployeeList from "./pages/employeeList";
import ProjectList from "./pages/projectList";
import UserDetailsList from "./pages/userDetailsList";
import AppLayout from "./components/AppLayout";
import ProtectedRoute from "./components/ProtectedRoutes";

function App(){
  return(
    <BrowserRouter>
    {/* define application routes */}
    <Routes>
      {/* public page: no login required */}
      <Route path="/" element={<Login />} />
      {/* check authentication before displaying the application */}
      {/* Application pages with navbar */}
      <Route element={<ProtectedRoute/>}>
      <Route element={<AppLayout/>}>
        {/* Dashboard*/}
        <Route path="/dashboard" element={<Dashboard />} />
        {/* Department page*/}
        <Route path="/department" element={<DepartmentList />} />
        {/* employee page*/}
        <Route path="/employee" element={<EmployeeList />} />
        {/* Project page*/}
        <Route path="/project" element={<ProjectList />} />
        {/* User details page*/}
        <Route path="/userdetails" element={<UserDetailsList />} />
      </Route>
      </Route>
    </Routes>
    </BrowserRouter>
  );
}

export default App;