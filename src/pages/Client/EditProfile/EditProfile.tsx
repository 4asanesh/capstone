import React, { useMemo, useRef, useState } from "react";
import "./EditProfile.css";

type TrainingGoal = "Get fitter" | "Improve skills" | "Competition prep";

export type EditProfileData = {
  firstName: string;
  lastName: string;
  about: string;
  sport: string;
  trainingGoal: TrainingGoal | "";
  profileImage?: string; // preview data url
};

type Props = {
  initial?: Partial<EditProfileData>;
  onSubmit?: (data: EditProfileData) => void;
};

export default function EditProfile({ initial, onSubmit }: Props) {
  const sports = useMemo(
    () => ["", "Tennis", "Swimming", "Football", "Basketball"],
    []
  );

  const fileRef = useRef<HTMLInputElement | null>(null);

  const [data, setData] = useState<EditProfileData>({
    firstName: initial?.firstName ?? "",
    lastName: initial?.lastName ?? "",
    about: initial?.about ?? "",
    sport: initial?.sport ?? "",
    trainingGoal: (initial?.trainingGoal as TrainingGoal) ?? "",
    profileImage: initial?.profileImage,
  });

  const canSubmit =
    data.firstName.trim() &&
    data.lastName.trim() &&
    data.about.trim() &&
    data.sport.trim() &&
    data.trainingGoal;

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setData((prev) => ({ ...prev, [name]: value }));
  };

  const handlePickImage = () => fileRef.current?.click();

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      setData((prev) => ({ ...prev, profileImage: String(reader.result) }));
    };
    reader.readAsDataURL(file);
  };

  const submit = () => {
    const payload: EditProfileData = {
      ...data,
      firstName: data.firstName.trim(),
      lastName: data.lastName.trim(),
      about: data.about.trim(),
    };
    onSubmit?.(payload);
  };

  return (
    <div className="ep-page">
      <div className="ep-card">
        <div className="ep-header">Edit Profile</div>

        {/* Avatar row */}
        <div className="ep-avatarRow">
          <div className="ep-avatar" aria-hidden="true">
            {data.profileImage ? (
              <img className="ep-avatarImg" src={data.profileImage} alt="" />
            ) : (
              <div className="ep-avatarInner" />
            )}
          </div>

          <button className="ep-picBtn" type="button" onClick={handlePickImage}>
            Add Profile Picture
          </button>

          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            className="ep-hiddenFile"
            onChange={handleFile}
          />
        </div>

        {/* Name fields */}
        <div className="ep-field">
          <label className="ep-label">Name</label>
          <input
            className="ep-input"
            name="firstName"
            value={data.firstName}
            onChange={handleChange}
          />
        </div>

        <div className="ep-field">
          <label className="ep-label">Last Name</label>
          <input
            className="ep-input"
            name="lastName"
            value={data.lastName}
            onChange={handleChange}
          />
        </div>

        {/* About */}
        <div className="ep-block">
          <div className="ep-blockTitle">About</div>
          <textarea
            className="ep-textarea"
            name="about"
            value={data.about}
            onChange={handleChange}
            rows={4}
            placeholder="About Text"
          />
        </div>

        {/* Sport */}
        <div className="ep-block">
          <div className="ep-blockTitle">What sport are you interested in?</div>
          <select
            className="ep-select"
            name="sport"
            value={data.sport}
            onChange={handleChange}
          >
            <option value="">Sport</option>
            {sports
              .filter((s) => s !== "")
              .map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
          </select>
        </div>

        {/* Training preferences */}
        <div className="ep-block">
          <div className="ep-blockTitle">Your Training Preferences</div>

          <div className="ep-subTitle">Training Goal</div>

          <label className="ep-radio">
            <input
              type="radio"
              name="trainingGoal"
              value="Get fitter"
              checked={data.trainingGoal === "Get fitter"}
              onChange={handleChange}
            />
            Get fitter
          </label>

          <label className="ep-radio">
            <input
              type="radio"
              name="trainingGoal"
              value="Improve skills"
              checked={data.trainingGoal === "Improve skills"}
              onChange={handleChange}
            />
            Improve skills
          </label>

          <label className="ep-radio">
            <input
              type="radio"
              name="trainingGoal"
              value="Competition prep"
              checked={data.trainingGoal === "Competition prep"}
              onChange={handleChange}
            />
            Competition prep
          </label>
        </div>
      </div>

      <div className="ep-submitRow">
        <button className="ep-submit" disabled={!canSubmit} onClick={submit}>
          Submit
        </button>
      </div>
    </div>
  );
}
