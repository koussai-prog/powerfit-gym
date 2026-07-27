import { useState } from "react";
import { Outlet } from "react-router-dom";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import MembershipModal from "../components/MembershipModal";

function MainLayout() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState("Premium");

  const openMembershipModal = (plan = "Premium") => {
    setSelectedPlan(plan);
    setIsModalOpen(true);
  };

  return (
    <>
      <Navbar onJoinClick={() => openMembershipModal()} />

      <main>
        <Outlet
          context={{
            openMembershipModal,
          }}
        />
      </main>

      <Footer />

      <MembershipModal
        open={isModalOpen}
        selectedPlan={selectedPlan}
        onClose={() => setIsModalOpen(false)}
      />
    </>
  );
}

export default MainLayout;
