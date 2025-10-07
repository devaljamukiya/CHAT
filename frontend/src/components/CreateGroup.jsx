import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function CreateGroup() {
  const [form, setForm] = useState({ group_name: "", user_id: [] });
  const [users, setUsers] = useState([]);
  const token = localStorage.getItem("token");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const response = await fetch("http://localhost:3000/user/", {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const data = await response.json();

        if (Array.isArray(data)) {
          setUsers(data);
        } else {
          setUsers([]);
        }
      } catch (error) {
        setUsers([]);
      }
    };

    if (token) fetchUser();
  }, [token]);

  const handleChange = (e) => {
    const selectedUsers = Array.from(e.target.selectedOptions, (option) => option.value);
    setForm({ ...form, user_id: selectedUsers });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      ...form,
      user_id: form.user_id.map((id) => parseInt(id)),
    };

    try {
      const response = await fetch("http://localhost:3000/group/create", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });

      const result = await response.json();

      if (response.ok) {
        alert("Group created successfully");
        navigate("/chat");
      } else {
        alert(result.message || "Failed to create group");
      }
    } catch (error) {
      alert("Something went wrong");
    }
  };

  return (
    <div className="container mt-5">
      <h2 className="mb-4 text-center">Create Group</h2>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label htmlFor="group-name">Group Name</label>
          <input
            type="text"
            name="group_name"
            id="group-name"
            className="form-control"
            placeholder="Enter Group Name"
            value={form.group_name}
            onChange={(e) => setForm({ ...form, group_name: e.target.value })}
            required
          />
        </div>

        <div className="mb-3">
          <label htmlFor="select-member">Select Members</label>
          <select
            name="user_id"
            id="select-member"
            className="form-control"
            multiple
            value={form.user_id}
            onChange={handleChange}
            required
          >
            {users.length > 0 ? (
              users.map((user) => (
                <option key={user.user_id} value={user.user_id}>
                  {user.username}
                </option>
              ))
            ) : (
              <option disabled>No users available</option>
            )}
          </select>
        </div>

        <button type="submit" className="btn btn-primary w-100">
          Create Group
        </button>
      </form>
    </div>
  );
}

export default CreateGroup;
