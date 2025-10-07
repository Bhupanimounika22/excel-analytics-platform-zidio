import { useEffect, useState } from "react";
import axios from "axios";
import "../styles/Profile.css";

function Profile() {
  const [form, setForm] = useState({
    name: "",
    profession: "",
    profilePic: null,
    preview: "",
  });
  const [successMsg, setSuccessMsg] = useState("");

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem("token");
        const { data } = await axios.get("http://localhost:5000/api/users/profile", {
          headers: { Authorization: `Bearer ${token}` },
        });

        setForm({
          name: data.name || "",
          profession: data.profession || "",
          profilePic: null,
          preview: data.profilePic || "",
        });
      } catch (err) {
        console.error("Failed to load profile:", err);
      }
    };

    fetchProfile();
  }, []);

  const handleInput = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleFile = (e) => {
    const file = e.target.files[0];
    setForm({
      ...form,
      profilePic: file,
      preview: URL.createObjectURL(file),
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem("token");
    const formData = new FormData();

    formData.append("name", form.name);
    formData.append("profession", form.profession);
    if (form.profilePic) formData.append("profilePic", form.profilePic);

    try {
      await axios.put("http://localhost:5000/api/users/profile", formData, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      });
      setSuccessMsg("SUCCESS! Profile updated.");
      setTimeout(() => {
        window.location.href = "/dashboard";
      }, 1500);
    } catch (err) {
      console.error("Update error:", err);
      window.alert("Something went wrong.");
    }
  };

  return (
    <div className="profile-page">
      <form className="profile-form" onSubmit={handleSubmit}>
        <h2>Edit Profile</h2>

        {form.preview && (
          <img
            src={
              form.preview.startsWith("http")
                ? form.preview
                : `http://localhost:5000${form.preview}`
            }
            alt="preview"
            className="avatar-preview"
          />
        )}

        <input type="file" accept="image/*" onChange={handleFile} />
        <input
          type="text"
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={handleInput}
          required
        />
        <input
          type="text"
          name="profession"
          placeholder="Profession (e.g., Data Analyst)"
          value={form.profession}
          onChange={handleInput}
        />

        {successMsg && <div className="success-msg">{successMsg}</div>}
        <button type="submit">Save Changes</button>
      </form>
    </div>
  );
}

export default Profile;
