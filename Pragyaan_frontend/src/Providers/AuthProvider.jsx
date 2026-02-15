import AuthContext from "../Contexts/AuthContext";
import { useState, useEffect } from "react";

const AuthProvider = ({ children }) => {

  const [user, setUser] = useState({
    id: sessionStorage.getItem("id") || null,
    name: sessionStorage.getItem("name") || null,
    phone: sessionStorage.getItem("phone") || null,
    email: sessionStorage.getItem("email") || null,
  });

  useEffect(() => {

    if (user.id) {
      sessionStorage.setItem("id", user.id);
      sessionStorage.setItem("name", user.name);
      sessionStorage.setItem("phone", user.phone);
      sessionStorage.setItem("email", user.email);
    }
    else {
      sessionStorage.removeItem("id");
      sessionStorage.removeItem("name");
      sessionStorage.removeItem("phone");
      sessionStorage.removeItem("email");
    }
  }, [user]);

  return (
    <AuthContext.Provider value={{ user, setUser }}>
      {children}
    </AuthContext.Provider>
  );

};

export default AuthProvider;
