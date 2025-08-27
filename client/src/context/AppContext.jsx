import { createContext, useContext, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const AppContext = createContext();

export const AppContextProvider = ({ children }) => {
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [chats, setChats] = useState([]);
  const [selectedChat, setSelectedChat] = useState(null);
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "light");

  const fetchUser = () => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    if (storedUser) {
      setUser(storedUser);
    } else {
      navigate("/login");
    }
  };

 useEffect(()=>
{
    fetchUser();
}
,[])
  const fetchUsersChats = async () => {
    const dummyChats = [
      { id: 1, name: "General Chat" },
      { id: 2, name: "Tech Talk" },
      { id: 3, name: "Random" },
    ];
    setChats(dummyChats);
    setSelectedChat(dummyChats[0]); 
  };

  
  useEffect(() => {
    if(user)
    {
    fetchUsersChats();
    }
    else{
        setChats([])
        setSelectedChat(null)
    }
    
  }, [user]);

  
  useEffect(() => {
    localStorage.setItem("theme", theme);
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [theme]);

  const value = {
    user,
    setUser,
    chats,
    setChats,
    selectedChat,
    setSelectedChat,
    theme,
    setTheme,
    fetchUser,
    fetchUsersChats,
    navigate,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useAppContext = () => useContext(AppContext);
