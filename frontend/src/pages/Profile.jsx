import Layout from "../components/Layout";
import { useAuth } from "../context/AuthContext";
import { authAPI } from "../services/api";
import { useState, useEffect } from "react";

export default function Profile() {
  const { user } = useAuth();
  const [profile, setProfile] = useState(null);
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({});
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await authAPI.getProfile();
        setProfile(res.data);
        setForm({
          name: res.data.name || "",
          age: res.data.age || "",
          gender: res.data.gender || "",
          bloodGroup: res.data.bloodGroup || "",
          emergencyContact: res.data.emergencyContact || "",
          medicalConditions: res.data.medicalConditions?.join(", ") || "",
          allergies: res.data.allergies?.join(", ") || "",
          height: res.data.height || "",
          weight: res.data.weight || "",
          address: res.data.address || "",
        });
      } catch (err) {
        console.error("Failed to fetch profile", err);
      }
    };
    fetchProfile();
  }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSave = async () => {
    setLoading(true);
    setMessage("");
    try {
      const data = {
        ...form,
        medicalConditions: form.medicalConditions ? form.medicalConditions.split(",").map((s) => s.trim()) : [],
        allergies: form.allergies ? form.allergies.split(",").map((s) => s.trim()) : [],
        age: form.age ? Number(form.age) : undefined,
        height: form.height ? Number(form.height) : undefined,
        weight: form.weight ? Number(form.weight) : undefined,
      };
      const res = await authAPI.updateProfile(data);
      setProfile(res.data);
      setEditing(false);
      setMessage("Profile updated successfully!");
    } catch (err) {
      setMessage(err.response?.data?.message || "Failed to update profile");
    }
    setLoading(false);
  };

  return (
    <Layout title="Profile">
      <div className="card" style={{ maxWidth: "700px", margin: "0 auto" }}>
        <div className="profile-header" style={{ marginBottom: "24px" }}>
          <div className="profile-avatar">
            {user?.name?.charAt(0)?.toUpperCase() || "U"}
          </div>
          <div className="profile-info">
            <h2>{profile?.name || user?.name}</h2>
            <p>{profile?.email || user?.email}</p>
          </div>
        </div>

        {message && (
          <div style={{
            padding: "12px 16px",
            borderRadius: "var(--radius-sm)",
            background: message.includes("success") ? "#d1fae5" : "#fee2e2",
            color: message.includes("success") ? "#059669" : "#dc2626",
            marginBottom: "16px",
            fontSize: "14px",
          }}>
            {message}
          </div>
        )}

        {!editing ? (
          <>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
              {profile?.age && <div className="form-group"><label>Age</label><div style={{ padding: "12px 0" }}>{profile.age}</div></div>}
              {profile?.gender && <div className="form-group"><label>Gender</label><div style={{ padding: "12px 0" }}>{profile.gender}</div></div>}
              {profile?.bloodGroup && <div className="form-group"><label>Blood Group</label><div style={{ padding: "12px 0" }}>{profile.bloodGroup}</div></div>}
              {profile?.emergencyContact && <div className="form-group"><label>Emergency Contact</label><div style={{ padding: "12px 0" }}>{profile.emergencyContact}</div></div>}
              {profile?.height && <div className="form-group"><label>Height (cm)</label><div style={{ padding: "12px 0" }}>{profile.height}</div></div>}
              {profile?.weight && <div className="form-group"><label>Weight (kg)</label><div style={{ padding: "12px 0" }}>{profile.weight}</div></div>}
              {profile?.address && <div className="form-group" style={{ gridColumn: "1/-1" }}><label>Address</label><div style={{ padding: "12px 0" }}>{profile.address}</div></div>}
            </div>

            {profile?.medicalConditions?.length > 0 && (
              <div className="form-group">
                <label>Medical Conditions</label>
                <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", padding: "12px 0" }}>
                  {profile.medicalConditions.map((c, i) => (
                    <span key={i} className="badge active">{c}</span>
                  ))}
                </div>
              </div>
            )}

            {profile?.allergies?.length > 0 && (
              <div className="form-group">
                <label>Allergies</label>
                <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", padding: "12px 0" }}>
                  {profile.allergies.map((a, i) => (
                    <span key={i} className="badge missed">{a}</span>
                  ))}
                </div>
              </div>
            )}

            <button className="btn primary" onClick={() => setEditing(true)} style={{ marginTop: "20px" }}>
              Edit Profile
            </button>
          </>
        ) : (
          <>
            <div className="form-row">
              <div className="form-group">
                <label>Name</label>
                <input name="name" value={form.name} onChange={handleChange} />
              </div>
              <div className="form-group">
                <label>Age</label>
                <input name="age" type="number" value={form.age} onChange={handleChange} />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Gender</label>
                <select name="gender" value={form.gender} onChange={handleChange}>
                  <option value="">Select</option>
                  <option>Male</option>
                  <option>Female</option>
                  <option>Other</option>
                </select>
              </div>
              <div className="form-group">
                <label>Blood Group</label>
                <select name="bloodGroup" value={form.bloodGroup} onChange={handleChange}>
                  <option value="">Select</option>
                  <option>A+</option><option>A-</option><option>B+</option><option>B-</option>
                  <option>AB+</option><option>AB-</option><option>O+</option><option>O-</option>
                </select>
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Height (cm)</label>
                <input name="height" type="number" value={form.height} onChange={handleChange} />
              </div>
              <div className="form-group">
                <label>Weight (kg)</label>
                <input name="weight" type="number" value={form.weight} onChange={handleChange} />
              </div>
            </div>

            <div className="form-group">
              <label>Emergency Contact</label>
              <input name="emergencyContact" value={form.emergencyContact} onChange={handleChange} />
            </div>

            <div className="form-group">
              <label>Address</label>
              <input name="address" value={form.address} onChange={handleChange} />
            </div>

            <div className="form-group">
              <label>Medical Conditions (comma separated)</label>
              <input name="medicalConditions" value={form.medicalConditions} onChange={handleChange} placeholder="e.g., Diabetes, Hypertension" />
            </div>

            <div className="form-group">
              <label>Allergies (comma separated)</label>
              <input name="allergies" value={form.allergies} onChange={handleChange} placeholder="e.g., Penicillin, Peanuts" />
            </div>

            <div style={{ display: "flex", gap: "12px", marginTop: "20px" }}>
              <button className="btn primary" onClick={handleSave} disabled={loading}>
                {loading ? "Saving..." : "Save Changes"}
              </button>
              <button className="btn secondary" onClick={() => setEditing(false)}>
                Cancel
              </button>
            </div>
          </>
        )}
      </div>
    </Layout>
  );
}