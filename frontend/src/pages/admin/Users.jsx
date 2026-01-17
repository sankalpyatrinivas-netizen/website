import React, { useEffect, useState } from "react";
import { getUsers } from "../../api/userService";

const Users = () => {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const fetchUsers = async () => {
      const data = await getUsers();
      setUsers(data);
    };
    fetchUsers();
  }, []);

  return (
    <div>
      <h1>Users</h1>
      <ul>
        {users.map((u) => <li key={u._id}>{u.name} - {u.email}</li>)}
      </ul>
    </div>
  );
};

export default Users;
