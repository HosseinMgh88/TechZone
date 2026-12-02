import { useState } from "react";
import { FiUser, FiMail, FiLock, FiSave } from "react-icons/fi";
import "../Styles/AdminSettings.css";

const Settings = () => {
  const [account, setAccount] = useState({
    name: "Admin",
    email: "admin@techzone.com",
  });

  const [password, setPassword] = useState({
    current: "",
    newPassword: "",
    confirmPassword: "",
  });

  const handleAccountChange = (e) => {
    const { name, value } = e.target;

    setAccount((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handlePasswordChange = (e) => {
    const { name, value } = e.target;

    setPassword((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleAccountSubmit = (e) => {
    e.preventDefault();

    console.log("Account settings:", account);
  };

  const handlePasswordSubmit = (e) => {
    e.preventDefault();

    if (password.newPassword !== password.confirmPassword) {
      alert("Passwords do not match.");
      return;
    }

    console.log("Password settings:", password);
  };

  return (
    <div className="admin-settings">
      <div className="section-heading">
        <h2>Settings</h2>
        <p>Manage your account and security settings.</p>
      </div>

      <div className="settings-sections">
        <section className="settings-card">
          <div className="settings-card-header">
            <div className="settings-icon">
              <FiUser />
            </div>

            <div>
              <h2>Account</h2>
              <p>Manage your account information.</p>
            </div>
          </div>

          <form onSubmit={handleAccountSubmit}>
            <div className="settings-form-group">
              <label htmlFor="admin-name">Name</label>

              <div className="settings-input">
                <FiUser />
                <input
                  id="admin-name"
                  type="text"
                  name="name"
                  value={account.name}
                  onChange={handleAccountChange}
                />
              </div>
            </div>

            <div className="settings-form-group">
              <label htmlFor="admin-email">Email</label>

              <div className="settings-input">
                <FiMail />
                <input
                  id="admin-email"
                  type="email"
                  name="email"
                  value={account.email}
                  onChange={handleAccountChange}
                />
              </div>
            </div>

            <button type="submit" className="settings-save-button">
              <FiSave />
              Save Changes
            </button>
          </form>
        </section>

        <section className="settings-card">
          <div className="settings-card-header">
            <div className="settings-icon">
              <FiLock />
            </div>

            <div>
              <h2>Security</h2>
              <p>Change your account password.</p>
            </div>
          </div>

          <form onSubmit={handlePasswordSubmit}>
            <div className="settings-form-group">
              <label htmlFor="current-password">Current Password</label>

              <div className="settings-input">
                <FiLock />
                <input
                  id="current-password"
                  type="password"
                  name="current"
                  value={password.current}
                  onChange={handlePasswordChange}
                />
              </div>
            </div>

            <div className="settings-form-group">
              <label htmlFor="new-password">New Password</label>

              <div className="settings-input">
                <FiLock />
                <input
                  id="new-password"
                  type="password"
                  name="newPassword"
                  value={password.newPassword}
                  onChange={handlePasswordChange}
                />
              </div>
            </div>

            <div className="settings-form-group">
              <label htmlFor="confirm-password">Confirm Password</label>

              <div className="settings-input">
                <FiLock />
                <input
                  id="confirm-password"
                  type="password"
                  name="confirmPassword"
                  value={password.confirmPassword}
                  onChange={handlePasswordChange}
                />
              </div>
            </div>

            <button type="submit" className="settings-save-button">
              <FiLock />
              Change Password
            </button>
          </form>
        </section>
      </div>
    </div>
  );
};

export default Settings;