import React, { useState } from "react";
import { BrowserRouter, Routes, Route, Navigate, useNavigate } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";



// Screens
import Onboarding from "./pages/Client/Welcome/Onboarding";
import RoleSelection from "./pages/Client/RoleSelection/RoleSelection";
import SportSelection from "./pages/Client/SportSelection/SportSelection";
import TrainingPreferences from "./pages/Client/TrainingPreferences/TrainingPreferences";
import LocationAvailability from "./pages/Client/LocationAvailability/LocationAvailability";
import CoachPriorityPreference from "./pages/Client/CoachPriorityPreference/CoachPriorityPreference";
import CoachesMatch from "./pages/Client/CoachesMatch/CoachesMatch";
import CoachProfile from "./pages/Client/CoachProfile/CoachProfile";

import Signup from "./pages/Client/Signup/Signup";
import ClientProfile from "./pages/Client/ClientProfile/ClientProfile";
import EditProfile from "./pages/Client/EditProfile/EditProfile";

import Messages from "./pages/Client/Messages/Messages";

/* -----------------------------
   Wrapper screens (navigation)
-------------------------------- */

function OnboardingFlow() {
  const navigate = useNavigate();

  return <Onboarding onGetStarted={() => navigate("/role")} />;
}

function RoleScreen() {
  const navigate = useNavigate();

  return (
    <RoleSelection
      onSelect={() => navigate("/sport")}
    />
  );
}

function SportScreen() {
  const navigate = useNavigate();

  return (
    <SportSelection
      onBack={() => navigate("/role")}
      onContinue={() => navigate("/training")}
    />
  );
}

function TrainingScreen() {
  const navigate = useNavigate();

  return (
    <TrainingPreferences
      onBack={() => navigate("/sport")}
      onContinue={() => navigate("/location")}
    />
  );
}

function LocationScreen() {
  const navigate = useNavigate();

  return (
    <LocationAvailability
      onBack={() => navigate("/training")}
      onContinue={() => navigate("/importance")}
    />
  );
}

function ImportanceScreen() {
  const navigate = useNavigate();

  return (
    <CoachPriorityPreference
      onBack={() => navigate("/location")}
      onContinue={() => navigate("/matches")}
    />
  );
}

function MatchesScreen() {
  const navigate = useNavigate();

  return (
    <CoachesMatch
      onBack={() => navigate("/importance")}
      onViewProfile={() => navigate("/coach/1")}
    />
  );
}

function CoachProfileScreen() {
  const navigate = useNavigate();

  return (
    <CoachProfile
      coach={{
        name: "Maria Chen",
        sport: "Swimming",
        experience: "5 years",
        about: "I help athletes improve technique, endurance, and confidence."
      }}
      onConnect={() => alert("Request sent")}
    />
  );
}

function CreateAccount() {
  const navigate = useNavigate();

  return (
    <Signup
              onContinue={(data) => {
                setClient((prev) => ({
                  ...prev,
                  firstName: data.firstName,
                  lastName: data.lastName,
                }));
                navigate("/client-profile");
              }}
            />
  );
}

function ClientProfileScreen() {
  const navigate = useNavigate();

  return (
    <ClientProfile
  client={{
    name: "Client Name",
    sport: "Tennis",
    experience: "Intermediate",
    about: "Looking to improve skills and stay consistent with training.",
  }}
  onEditProfile={() => alert("Edit profile clicked")}
/>
  );
}

function EditProfileScreen() {
  const navigate = useNavigate();

  return (
    <EditProfile
    initial={{
      firstName: "Client",
      lastName: "Name",
      about: "About Text",
      sport: "Tennis",
      trainingGoal: "Get fitter",
    }}
    onSubmit={(updated) => {
      console.log(updated);
      setStep("clientProfile");
    }}
  />
  );
}



/* -----------------------------
   App Root
-------------------------------- */

export default function App() {
  return (
    <BrowserRouter>
      {/* Header visible after onboarding */}
      <Routes>
        <Route
          path="/*"
          element={
            <>
              <Header />
              <Routes>
                <Route path="/" element={<Navigate to="/onboarding" replace />} />
                <Route path="/onboarding" element={<OnboardingFlow />} />
                <Route path="role" element={<RoleScreen />} />
                <Route path="sport" element={<SportScreen />} />
                <Route path="training" element={<TrainingScreen />} />
                <Route path="location" element={<LocationScreen />} />
                <Route path="importance" element={<ImportanceScreen />} />
                <Route path="matches" element={<MatchesScreen />} />
                <Route path="coach/:id" element={<CoachProfileScreen />} />
                <Route path="browse" element={<MatchesScreen />} />
                <Route path="signup" element={<CreateAccount />} />
                <Route path="/profile" element={<ClientProfileScreen />} />
                <Route path="edit-profile" element={<EditProfileScreen />} />
                <Route path="/messages" element={<Messages />} />
                <Route path="requests" element={<div style={{ padding: 24 }}>My Requests</div>} />
                <Route path="messages" element={<div style={{ padding: 24 }}>Messages</div>} />
                <Route path="" element={<div style={{ padding: 24 }}>Profile</div>} />
              </Routes>
              <Footer />
            </>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}
