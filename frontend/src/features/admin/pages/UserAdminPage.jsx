import { getUsuarios } from "../../../shared/api/getJsonData";
import TablaUsuarios from "../components/TablaUsuarios";
import { useState, useEffect } from "react";

function UserAdminPage() {
  const [usuarios, setUsuarios] = useState([]);

  useEffect(() => {
    async function fetchData() {
      try {
        const data = await getUsuarios();
        setUsuarios(data);
      } catch (error) {
        console.error(error);
      }
    }
    fetchData();
  }, []);

  return (
    <div className="container py-4">
      <TablaUsuarios usuarios={usuarios}></TablaUsuarios>
    </div>
  );
}

export default UserAdminPage;
