import React, { useEffect, useState } from "react";
import { endpoints } from "../api";
import { useAuth } from "../AuthContext";

const StudentProfile: React.FC = () => {
  const { user } = useAuth();
  const [profile, setProfile] = useState<any>({
    rollNumber: "",
    department: "",
    semester: "",
  });
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);

  useEffect(() => {
    async function load() {
      const res = await endpoints.studentMe();
      setProfile(res.user?.profile || {});
    }
    load();
  }, []);

  async function onSave() {
    setLoading(true);
    setMsg(null);
    try {
      await endpoints.updateStudentMe(profile);
      setMsg("Saved");
    } catch (e: any) {
      setMsg(e.message || "Failed");
    } finally {
      setLoading(false);
    }
  }

  if (!user || user.role !== "student")
    return <div className="p-6">Not a student.</div>;

  return (
    <div className="p-6 max-w-xl mx-auto space-y-3">
      <h1 className="text-xl font-semibold">My Profile</h1>
      <div className="grid grid-cols-2 gap-3">
        <label className="col-span-2">Roll Number</label>
        <input
          className="border p-2 col-span-2"
          value={profile.rollNumber || ""}
          onChange={(e) =>
            setProfile({ ...profile, rollNumber: e.target.value })
          }
        />
        <label className="col-span-2">Department</label>
        <input
          className="border p-2 col-span-2"
          value={profile.department || ""}
          onChange={(e) =>
            setProfile({ ...profile, department: e.target.value })
          }
        />
        <label className="col-span-2">Semester</label>
        <input
          className="border p-2 col-span-2"
          value={profile.semester || ""}
          onChange={(e) => setProfile({ ...profile, semester: e.target.value })}
        />
      </div>
      <button
        className="bg-green-600 text-white px-4 py-2"
        onClick={onSave}
        disabled={loading}
      >
        {loading ? "Saving..." : "Save"}
      </button>
      {msg && <div className="text-sm">{msg}</div>}
    </div>
  );
};

export default StudentProfile;
