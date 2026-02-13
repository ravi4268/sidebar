import React, { useState, useEffect } from "react";
import "./User.css";

const User = () => {

  // Load from localStorage on first render
  const [users, setUsers] = useState(() => {
    const savedUsers = localStorage.getItem("users");
    return savedUsers ? JSON.parse(savedUsers) : [];
  });

  const [form, setForm] = useState({
    name: "",
    email: "",
    role: "User",
  });

  // Save to localStorage whenever users change
  useEffect(() => {
    localStorage.setItem("users", JSON.stringify(users));
  }, [users]);

  // Add User
  const addUser = () => {
    if (!form.name || !form.email) {
      alert("Please fill all fields");
      return;
    }

    const lastId = users.length > 0 ? users[users.length - 1].id : 0;

    const newUser = {
      id: lastId + 1,
      name: form.name,
      email: form.email,
      role: form.role,
      status: "Active",
    };

    setUsers([...users, newUser]);
    setForm({ name: "", email: "", role: "User" });
  };

  // Block / Unblock
  const toggleStatus = (id) => {
    setUsers(
      users.map((user) =>
        user.id === id
          ? {
              ...user,
              status: user.status === "Active" ? "Blocked" : "Active",
            }
          : user
      )
    );
  };

  // Delete User
  const deleteUser = (id) => {
    const updatedUsers = users.filter((user) => user.id !== id);
    setUsers(updatedUsers);
  };

  return (
    <div className="user-container">
      <h2>User Management</h2>

      {/* Add User Form */}
      <div className="form-box">
        <input
          type="text"
          placeholder="Enter Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />

        <input
          type="email"
          placeholder="Enter Email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />

        <select
          value={form.role}
          onChange={(e) => setForm({ ...form, role: e.target.value })}
        >
          <option value="User">User</option>
          <option value="Admin">Admin</option>
        </select>

        <button onClick={addUser}>Add User</button>
      </div>

      {/* Table */}
      <div className="table-wrapper">
        <table className="user-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {users.map((user) => (
              <tr key={user.id}>
                <td data-label="ID">{user.id}</td>
                <td data-label="Name">{user.name}</td>
                <td data-label="Email">{user.email}</td>
                <td data-label="Role">{user.role}</td>
                <td data-label="Status">
                  <span
                    className={
                      user.status === "Active" ? "active" : "blocked"
                    }
                  >
                    {user.status}
                  </span>
                </td>
                <td data-label="Action">
                  <button onClick={() => toggleStatus(user.id)}>
                    {user.status === "Active" ? "Block" : "Unblock"}
                  </button>
                  <button
                    className="delete"
                    onClick={() => deleteUser(user.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default User;