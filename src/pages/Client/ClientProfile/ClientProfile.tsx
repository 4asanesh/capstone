import React from "react";
import "./ClientProfile.css";

type Client = {
  name: string;
  sport: string;
  experience: string;
  about: string;
};

type Props = {
  client: Client;
  onEditProfile?: () => void;
};

export default function ClientProfile({ client, onEditProfile }: Props) {
  return (
    <div className="client-container">
      <div className="client-wrapper">
        {/* Profile Card */}
        <div className="client-card">
          <div className="client-top">
            <div className="client-avatar">
              <div className="client-avatar-inner" />
            </div>

            <div className="client-info">
              <div className="client-name">{client.name}</div>
              <div className="client-sub">{client.sport}</div>
              <div className="client-sub">{client.experience}</div>
            </div>
          </div>

          <button className="client-edit" onClick={onEditProfile}>
            Edit Profile
          </button>
        </div>

        {/* About Section */}
        <div className="client-aboutCard">
          <div className="client-aboutTitle">About</div>
          <div className="client-aboutText">{client.about}</div>
        </div>
      </div>
    </div>
  );
}
