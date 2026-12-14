import { useEffect, useState } from "react";
import { addDepartment, updateDepartment } from "../services/departmentService";

function DepartmentForm({ loadDepartments, departmentToEdit, setDepartmentsToEdit }) {
    const [departmentName, setDepartmentName] = useState("");
    const [error, setError] = useState("");
    const [saving, setSaving] = useState(false);

    // fill the textbox when a department is selected for editing
    useEffect(() => {
        if (departmentToEdit) {
            // eslint-disable-next-line react-hooks/set-state-in-effect
            setDepartmentName(departmentToEdit.DepartmentName);
            setError("");
        } else {
            setDepartmentName("");
        }
    }, [departmentToEdit]);

    const saveDepartment = async () => {
        if (departmentName.trim() === "") {
            setError("Department name is required");
            return;
        }
        try {
            setError("");
            setSaving(true);

            if (departmentToEdit) {
                // update the selected department
                await updateDepartment(departmentToEdit.DepartmentId, {
                    DepartmentName: departmentName.trim(),
                });
            } else {
                // add a new department
                await addDepartment({
                    DepartmentName: departmentName.trim(),
                });
            }

            setDepartmentName("");
            setDepartmentsToEdit(null); // leave edit mode
            await loadDepartments();    // refresh the list
        } catch (err) {
            console.error("Error saving department:", err);
            setError("Unable to save department, please try again");
        } finally {
            setSaving(false);
        }
    };

    const handleCancel = () => {
        setDepartmentName("");
        setError("");
        setDepartmentsToEdit(null);
    };

    return (
        <div className="mt-4">
            <h3>{departmentToEdit ? "Edit Department" : "Add Department"}</h3>
            {error && <div className="alert alert-danger">{error}</div>}
            <input
                className="form-control"
                placeholder="Department Name"
                value={departmentName}
                onChange={(e) => setDepartmentName(e.target.value)}
            />
            <button
                className="btn btn-primary mt-3"
                onClick={saveDepartment}
                disabled={saving}
            >
                {saving ? "Saving..." : departmentToEdit ? "Update" : "Save"}
            </button>
            {departmentToEdit && (
                <button
                    className="btn btn-secondary mt-3 ms-2"
                    onClick={handleCancel}
                    disabled={saving}
                >
                    Cancel
                </button>
            )}
        </div>
    );

}

export default DepartmentForm;