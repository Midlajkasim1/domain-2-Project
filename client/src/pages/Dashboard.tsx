import { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

type User = { id: number; name: string; email: string };

type Props = {
  username: string;
  onLogout: () => void;
};

export default function AdminDashboard({ username, onLogout }: Props) {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [editingUserId, setEditingUserId] = useState<number | null>(null);
  const [editName, setEditName] = useState("");
  const [editEmail, setEditEmail] = useState("");

  const token = localStorage.getItem("token") || "";

  // Fetch all users
  const fetchUsers = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await axios.get(`http://localhost:4005/api/admin/users`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setUsers(res.data.users);
    } catch (err: any) {
      setError(err.response?.data?.msg || "Failed to fetch users");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // Start editing a user
  const startEditing = (user: User) => {
    setEditingUserId(user.id);
    setEditName(user.name);
    setEditEmail(user.email);
  };

  const cancelEditing = () => {
    setEditingUserId(null);
    setEditName("");
    setEditEmail("");
  };

  const saveEditing = async () => {
      if (!editName.trim() || !editEmail.trim()) {
      toast.error("Name and Email cannot be empty");
      return;
    }
    try {
      await axios.put(
        `http://localhost:4005/api/admin/users/${editingUserId}`,
        { name: editName, email: editEmail },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      toast.success("User updated successfully");
      cancelEditing();
      fetchUsers();
    } catch (err: any) {
      toast.error(err.response?.data?.msg || err.message || "Failed to update user");
    }
  };

  // Delete a user
  const handleDelete = async (id: number) => {
  
    try {
      await axios.delete(`http://localhost:4005/api/admin/users/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      toast.success("User deleted successfully");
      fetchUsers();
    } catch (err: any) {
      toast.error(err.response?.data?.msg || "Failed to delete user");
    }
  };

  return (
    <div
      style={{
        maxWidth: 700,
        margin: "auto",
        padding: 20,
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
        backgroundColor: "#f5f7fa",
        borderRadius: 8,
        boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
      }}
    >
      <h2 style={{ color: "#2c3e50" }}>Admin Dashboard</h2>
      <div style={{ marginBottom: 15, display: "flex", alignItems: "center" }}>
      
        <button
          onClick={onLogout}
          style={{
            backgroundColor: "#e74c3c",
            color: "white",
            border: "none",
            padding: "8px 16px",
            borderRadius: 4,
            cursor: "pointer",
          }}
        >
          Logout
        </button>
      </div>

      {loading && <p>Loading users...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      <ul style={{ listStyle: "none", padding: 0 }}>
        {users.length === 0 && !loading && <li>No users found.</li>}

        {users.map((user) => (
          <li
            key={user.id}
            style={{
              backgroundColor: "white",
              marginBottom: 12,
              padding: 12,
              borderRadius: 6,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
            }}
          >
            {editingUserId === user.id ? (
              <>
                <input
                  type="text"
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  style={{ marginRight: 10, flex: 1, padding: 6, fontSize: 14 }}
                />
                <input
                  type="email"
                  value={editEmail}
                  onChange={(e) => setEditEmail(e.target.value)}
                  style={{ marginRight: 10, flex: 1, padding: 6, fontSize: 14 }}
                />
                <button
                  onClick={saveEditing}
                  style={{
                    marginRight: 6,
                    backgroundColor: "#27ae60",
                    color: "white",
                    border: "none",
                    padding: "6px 12px",
                    borderRadius: 4,
                    cursor: "pointer",
                  }}
                >
                  Save
                </button>
                <button
                  onClick={cancelEditing}
                  style={{
                    backgroundColor: "#95a5a6",
                    color: "white",
                    border: "none",
                    padding: "6px 12px",
                    borderRadius: 4,
                    cursor: "pointer",
                  }}
                >
                  Cancel
                </button>
              </>
            ) : (
              <>
                <span style={{ flex: 1, fontSize: 16, color: "#2c3e50" }}>
                  {user.name} - {user.email}
                </span>
                <div>
                  <button
                    onClick={() => startEditing(user)}
                    style={{
                      marginRight: 8,
                      backgroundColor: "#2980b9",
                      color: "white",
                      border: "none",
                      padding: "6px 12px",
                      borderRadius: 4,
                      cursor: "pointer",
                    }}
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(user.id)}
                    style={{
                      backgroundColor: "#c0392b",
                      color: "white",
                      border: "none",
                      padding: "6px 12px",
                      borderRadius: 4,
                      cursor: "pointer",
                    }}
                  >
                    Delete
                  </button>
                </div>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
