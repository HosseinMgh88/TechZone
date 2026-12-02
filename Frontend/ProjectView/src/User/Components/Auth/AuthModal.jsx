import { useState } from "react";
import LoginForm from "./LoginForm";
import RegisterForm from "./RegisterForm";
import "../Styles/AuthModal.css";
function AuthModal({ opensModal, closeModal }) {

  const [mode, setMode] = useState("login");


  return (
    <>
      {opensModal && (
        <div className="auth-overlay">
          <div className="auth-modal">
            {mode === "login" ? (
              <LoginForm setMode={setMode} closeModal={closeModal}/>
            ) : (
              <RegisterForm setMode={setMode} closeModal={closeModal}/>
            )}
          </div>
        </div>
      )}
    </>
  );
}

export default AuthModal;
