import { useEffect } from "react";
import { useParams } from "react-router-dom";
import EmployeesTable from "../../employees/table"
import useUserStore from "@/store/users";

export const DepartmentEmployeesTable = () => {
  const { id } = useParams<{ id: string }>();
  const { setDepartmentFilter, fetchAllUsers } = useUserStore();

  useEffect(() => {
    setDepartmentFilter(id ?? null);
    fetchAllUsers({ page: 1, limit: 10 });
  }, [id, setDepartmentFilter, fetchAllUsers]);

  return (
    <EmployeesTable />
  )
}