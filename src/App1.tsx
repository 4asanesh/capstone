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





/*import React, { useState } from "react";
import Header from "./component/Header";

export default function App() {
  const [active, setActive] = useState("browse");

  return (
    <>
      <Header active={active} onNav={setActive} />
      <div style={{ padding: 20 }}>Current tab: {active}</div>
    </>
  );
}*/

function App() {
  return (

    //<Onboarding onGetStarted={() => alert("Go to next screen")} />
    //<RoleSelection onSelect={(role) => console.log("Selected:", role)} />
    //<SportSelection
  //onBack={() => console.log("Go Back")}
  //onContinue={(sport) => console.log("Selected Sport:", sport)}
///>
//<TrainingPreferences
  //onBack={() => console.log("Back")}
  //onContinue={(data) => console.log("Training Prefs:", data)}
///>
//<LocationAvailability
 // onBack={() => console.log("Back")}
  //onContinue={(data) => console.log("Form data:", data)}
///>
//<CoachPriorityPreference
  //onBack={() => console.log("Back")}
  //onContinue={(ordered) => console.log("Order:", ordered)}
///>
/*<CoachesMatch
  onBack={() => console.log("Back")}
  onViewProfile={(coach) => console.log("View:", coach)}
  coaches={[
    { id: 1, name: "Alex Johnson", sport: "Tennis", experience: "8 years" },
    { id: 2, name: "Maria Chen", sport: "Swimming", experience: "5 years" },
    // ...
  ]}
  />
  */
  //<CoachProfile
  //coach={{
   // name: "Maria Chen",
    //sport: "Swimming",
    //experience: "5 years",
    //about: "I help athletes improve technique, endurance, and confidence.",
  //}}
  //onConnect={(coach) => console.log("Connect clicked:", coach)}
///>
//<Signup
          //onContinue={(data) => {
           // console.log("Account created:", data);
          // setStep("app"); // enter main app
          //}}
        ///>

        /*<ClientProfile
  client={{
    name: "Client Name",
    sport: "Tennis",
    experience: "Intermediate",
    about: "Looking to improve skills and stay consistent with training.",
  }}
  onEditProfile={() => alert("Edit profile clicked")}
/>*/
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

export default App;
