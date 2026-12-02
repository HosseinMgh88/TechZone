import { useState, useEffect } from "react";
import "../Styles/EditProfile.css"
function EditProfile() {
  const [userData, setUserData] = useState({
    name: "",
    email: "",
  });
  const [pupUpMessage, setPupUpMessage] = useState("");
  const [messageType, setMessageType] = useState("");
  const [loading, setLoading] = useState(true);

  const closePupUpMessage = () => {
    setTimeout(() => {
        setMessageType("")
        setPupUpMessage("")
    }, 4000)
  }

  const getUserData = async () => {
    setLoading(true);
    const response = await fetch(
      "http://localhost:5182/api/users/edit/profile",
      {
        credentials: "include",
      },
    );
    const data = await response.json();
    if (!response.ok) {
      setMessageType(data.type);
      setPupUpMessage(data.message);
      setLoading(false);
      closePupUpMessage()
      return;
    }
    setUserData({
      name: data.name,
      email: data.email,
    });
    setLoading(false);
  };

  const handleSubmit = async(e) => {
    setMessageType("success")
    setPupUpMessage("Editing your information...")
    e.preventDefault()
    const response = await fetch("http://localhost:5182/api/users/edit/profile/newData", {
        credentials: "include",
        method: "PUT",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(userData) 
    })
    const data = await response.json()
    if (!response.ok) {
        setMessageType(data.type)
        setPupUpMessage(data.message)
        closePupUpMessage()
        return
    }
    setMessageType(data.type)
    setPupUpMessage(data.message)
    closePupUpMessage()
    setUserData({
        name: "",
        email: ""
    })
  }

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    getUserData();
  }, []);

  return (
    <section className="edit-profile">
      <div className="section-heading">
        <h2>Edit Profile</h2>
        <p> Update your account information.</p>
      </div>

      {loading && (
        <div className="loading-box">
          <div className="loading-circle">
            <span></span>
            <span></span>
            <span></span>
          </div>
          <h2>Loading Cart Items...</h2>
        </div>
      )}

      <div
        className={`pup-up-message ${pupUpMessage ? "active" : ""} ${messageType}`}
      >
        <p>{pupUpMessage}</p>
      </div>
      <form className="edit-profile-form" onSubmit={handleSubmit}>
        <h2>Prodile Information</h2>
        <div className="form-group">
          <input
            type="text"
            id="name"
            name="name"
            value={userData.name}
            placeholder="Enter your name"
            onChange={(e) =>
              setUserData({
                ...userData,
                name: e.target.value,
              })
            }
          />
        </div>

        <div className="form-group">
          <input
            type="email"
            id="email"
            name="email"
            value={userData.email}
            placeholder="Enter your email"
            onChange={(e) =>
              setUserData({
                ...userData,
                email: e.target.value,
              })
            }
          />
        </div>

        <button type="submit">Save Changes</button>
      </form>
    </section>
  );
}
export default EditProfile;
