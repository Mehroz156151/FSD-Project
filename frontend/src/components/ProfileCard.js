import React, { useEffect, useState } from "react";
import axios from "axios";

function ProfileCard() {
  const [profile, setProfile] = useState({});
  const [editing, setEditing] = useState(false);
  const [bio, setBio] = useState("");

  useEffect(() => {
    axios.get("http://localhost:5000/api/profile").then((res) => {
      setProfile(res.data);
      setBio(res.data.bio);
    });
  }, []);

  const saveBio = () => {
    axios.put("http://localhost:5000/api/profile", { bio }).then((res) => {
      setProfile(res.data);
      setEditing(false);
    });
  };

  return (
    <div className="card">
      <img src={profile.avatar} alt="avatar" style={{ borderRadius: "50%" }} />
      <h3>{profile.name}</h3>
      {editing ? (
        <>
          <textarea value={bio} onChange={(e) => setBio(e.target.value)} />
          <button onClick={saveBio}>Save</button>
        </>
      ) : (
        <p>{profile.bio}</p>
      )}
      <button onClick={() => setEditing(!editing)}>
        {editing ? "Cancel" : "Edit"}
      </button>
      <div>
        <a href={profile?.links?.github}>GitHub</a> |{" "}
        <a href={profile?.links?.linkedin}>LinkedIn</a>
      </div>
    </div>
  );
}

export default ProfileCard;
