import { useEffect, useState } from "react";
import "./App.css";
import { BrowserRouter } from "react-router-dom";
import HRAppV4 from "./pages/Main";

 

const hrIdsString = import.meta.env.VITE_APP_HR_IDS || '';
const HR_USER_IDS = hrIdsString.split(',');

console.log("HR Manager IDs:", HR_USER_IDS);

function App() {
  const [user, setUser] = useState(null);
  const [role, setRole] = useState(null);
  const [initialRole, setInitialRole] = useState(null); // Naya state: User ka original role store karne ke liye
  const [bitrixReady, setBitrixReady] = useState(false);
  const [error, setError] = useState(null);

  const isInsideBitrix = () => {
    try {
      return window !== window.parent;
    } catch {
      return false;
    }
  };

  useEffect(() => {
    const handleUserData = (userData) => {
      if (!userData || !userData.ID) {
        throw new Error("Bitrix se User ID nahi mila.");
      }
      setUser(userData);
      
      const userRole = HR_USER_IDS.includes(String(userData.ID)) ? 'hr_manager' : 'agent';
      setRole(userRole);
      setInitialRole(userRole); 

      console.log(`User ID: ${userData.ID},: ${userRole}`);
      
      setBitrixReady(true);
    };

    const loadUserDev = async () => {
      try {
        const resp = await fetch(
          "https://imzacrm.com/rest/1/pred1t7ibvqsoh2g/user.current"
        );
        const data = await resp.json();
        const userData = data?.result;
        if (!userData) throw new Error("No user data found");
        
        handleUserData(userData);
      } catch (err) {
        setError("Failed to load user in development.");
      }
    };

    const loadUserProd = async () => {
        try {
            if (!window.B24Js) {
                const script = document.createElement("script");
                script.src = "https://unpkg.com/@bitrix24/b24jssdk@latest/dist/umd/index.min.js";
                script.onload = async () => {
                    const $b24 = await window.B24Js.initializeB24Frame();
                    const response = await $b24.callMethod("user.current");
                    handleUserData(response.getData().result);
                };
                script.onerror = () => setError("Failed to load Bitrix SDK.");
                document.body.appendChild(script);
            } else {
                const $b24 = await window.B24Js.initializeB24Frame();
                const response = await $b24.callMethod("user.current");
                handleUserData(response.getData().result);
            }
        } catch (err)
 {
            setError("Failed to initialize Bitrix24 SDK.");
        }
    };

    if (import.meta.env.VITE_APP_MODE === "development") {
      console.log("running in development mode");
      loadUserDev();
    } else {
      console.log("production mode");
      if (!isInsideBitrix()) {
        setError("Sorry. This app can only be used inside Bitrix24.");
        return;
      }
      loadUserProd();
    }
  }, []);

  const handleRoleChange = (newRole) => {
    console.log(`View badla gaya. Naya role: ${newRole}`);
    if (newRole === 'hr_manager') {
      console.log(`HR View Clicked. Simulating HR User ID: ${HR_USER_IDS[0]}`);
    }
    setRole(newRole);
  };

  if (error) {
    return <div className="flex items-center justify-center min-h-screen text-red-600 font-semibold">{error}</div>;
  }

  if (!bitrixReady || !user || !role) {
    return <div className="flex items-center justify-center min-h-screen text-gray-500">Loading Bitrix24 User...</div>;
  }

  return (
    <div className="min-h-screen min-w-screen">
      {/* Ab hum original role (initialRole) bhi aage bhejenge */}
      <HRAppV4 user={user} role={role} onRoleChange={handleRoleChange} initialRole={initialRole} />
    </div>
  );
}

function AppWrapper() {
  const base =
    import.meta.env.MODE === "development" ? "/" : "/imza/inventory-management";

  return (
    <BrowserRouter basename={base}>
      <App />
    </BrowserRouter>
  );
}

export default AppWrapper;

