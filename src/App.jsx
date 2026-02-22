import './App.css'
//import userData from '../'
import { useState, useEffect } from 'react'
import UserProfile from './components/UserProfile/UserProfile'

function App() {
  const [user,setUser] = useState(null);

  useEffect(() => {
    fetch('/data/users.json')
      .then(res => res.json())
      .then(data => setUser(data.user))
      .catch(err => console.error("Ошибка загрузки мока", err));
  }, []);
  
  if (!user) {
    return <div>Загрузка профиля...</div>;
  }
  return(
    <>
    <UserProfile name={user.name} email={user.email} avatar={user.avatarUrl} bio={user.bio}  />
    </>
  )
}

export default App
