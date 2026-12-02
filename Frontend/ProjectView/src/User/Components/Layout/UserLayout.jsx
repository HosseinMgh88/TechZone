import Header from "./Header";
import Footer from "./Footer";
import AuthModal from "../Auth/AuthModal";
import { Outlet } from "react-router-dom";
import { useState } from "react";

function UserLayout() {
    const [opensModal,setOpensModal] = useState(false)
    const openModal = () => {
        setOpensModal(true)
    }
    const closeModal = () => {
      setOpensModal(false)
    }
  return (
    <>
      <Header openModal={openModal} closeModal={closeModal}/>
      <AuthModal opensModal={opensModal} closeModal={closeModal}/>
      <Outlet />
      <Footer />
    </>
  );
}
export default UserLayout;