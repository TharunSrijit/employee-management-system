import { useEffect, useState } from "react";
import { getDepartments } from "../services/departmentService";
import { addEmployee, updateEmployee } from "../services/employeeService";

function EmployeeForm({ loadEmployees,employeeToEdit,onCancelEdit }) {
  const [employeeName, setEmployeeName] = useState("");
  const [designation, setDesignation] = useState("");
  const [dateOfJoining, setDateOfJoining] = useState("");
  const [contact, setContact] = useState("");
  const [departmentId, setDepartmentId] = useState("");
  const [isActive, setIsActive] = useState(true);

  const [departments, setDepartments] = useState([]);
  const [loadingDepartment, setLoadingDepartments] = useState(true);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(()=>{
    if(employeeToEdit){
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setEmployeeName(employeeToEdit.EmployeeName||"")
        setDesignation(employeeToEdit.Designation||"")
        setDateOfJoining(employeeToEdit.DateOfJoining||"")
        setContact(employeeToEdit.Contacts||"")
        setIsActive(employeeToEdit.IsActive||"")

        const selectDepartmentId =
            employeeToEdit.DepartmentId ??
            departments.find(
                (department) =>
                department.DepartmentName ===
                employeeToEdit.Department?.DepartmentName
            )?.DepartmentId ??
            "";
        setDepartmentId(String(selectDepartmentId));
    }else{
        setEmployeeName("");
        setDesignation("");
        setDateOfJoining("");
        setContact("");
        setDepartmentId("");
        setIsActive(true);
    }
  }, [employeeToEdit, departments])

  // Load departments for the dropdown
  useEffect(() => {
    const loadDepartments = async () => {
      try {
        const response = await getDepartments();
        setDepartments(response.data);
      } catch (err) {
        console.error("Error Loading Departments", err);
        setError("Unable to load departments.");
      } finally {
        setLoadingDepartments(false);
      }
    };

    loadDepartments();
  }, []);

  // Add a new employee
  const handleSubmit = async (event) => {
    event.preventDefault();

    setError("");
    setSaving(true);

    const employeeData = {
      EmployeeName: employeeName,
      Designation: designation,
      DateOfJoining: dateOfJoining,
      Contacts: contact,
      DepartmentId: Number(departmentId),
      IsActive: isActive,
    };

    try {

        if(employeeToEdit){
            await updateEmployee(
                employeeToEdit.EmployeeId,
                employeeData
            );
            alert("Employee updated successfully!");
            onCancelEdit();
        }else{
            await addEmployee(employeeData);
            alert("Employee added Succefully")
        }

    //   await addEmployee(employeeData);
    //   alert("Employee added successfully.");

      setEmployeeName("");
      setDesignation("");
      setDateOfJoining("");
      setContact("");
      setDepartmentId("");
      setIsActive(true);

      await loadEmployees();
    } catch (err) {
      console.error("Error Saving Employee:", err);

      const responseData = err.response?.data;
      setError(
        typeof responseData === "object" && responseData !== null
          ? JSON.stringify(responseData)
          : "Unable to save employee. Please check the entered details."
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="card mb-4">
      <div className="card-header">
        <h4 className="mb-0">{employeeToEdit?"Edit Employee":"Add Employee"}</h4>
      </div>

      <div className="card-body">
        {error && <div className="alert alert-danger">{error}</div>}

        {loadingDepartment ? (
          <p>Loading departments...</p>
        ) : (
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label htmlFor="employeeName" className="form-label">
                Employee Name
              </label>
              <input
                type="text"
                className="form-control"
                id="employeeName"
                value={employeeName}
                onChange={(event) => setEmployeeName(event.target.value)}
                required
              />
            </div>

            <div className="mb-3">
              <label htmlFor="designation" className="form-label">
                Designation
              </label>
              <input
                type="text"
                className="form-control"
                id="designation"
                value={designation}
                onChange={(event) => setDesignation(event.target.value)}
                required
              />
            </div>

            <div className="mb-3">
              <label htmlFor="dateOfJoining" className="form-label">
                Date Of Joining
              </label>
              <input
                type="date"
                className="form-control"
                id="dateOfJoining"
                value={dateOfJoining}
                onChange={(event) => setDateOfJoining(event.target.value)}
                required
              />
            </div>

            <div className="mb-3">
              <label htmlFor="contact" className="form-label">
                Contact
              </label>
              <input
                type="text"
                className="form-control"
                id="contact"
                value={contact}
                onChange={(event) => setContact(event.target.value)}
                required
              />
            </div>

            <div className="mb-3">
              <label htmlFor="departmentId" className="form-label">
                Department
              </label>
              <select
                id="departmentId"
                className="form-select"
                value={departmentId}
                onChange={(event) => setDepartmentId(event.target.value)}
                required
              >
                <option value="">Select Department</option>
                {departments.map((department) => (
                  <option
                    key={department.DepartmentId}
                    value={department.DepartmentId}
                  >
                    {department.DepartmentName}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-check mb-3">
              <input
                type="checkbox"
                className="form-check-input"
                id="isActive"
                checked={isActive}
                onChange={(event) => setIsActive(event.target.checked)}
              />
              <label htmlFor="isActive" className="form-check-label">
                Active Employee
              </label>
            </div>

            <button
              type="submit"
              className="btn btn-primary"
              disabled={saving || loadingDepartment}
            >
              {saving ? "Saving..." : employeeToEdit ? "Update Employee": "Add Employee"}
            </button>
            {employeeToEdit&&(
                <button type="button" className="btn btn-secondary ms-2" 
                onClick={onCancelEdit}>Cancel</button>
            )}
          </form>
        )}
      </div>
    </div>
  );
}

export default EmployeeForm;