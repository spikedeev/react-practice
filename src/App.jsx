import './App.css'
//import userData from '../'
import { useState, useEffect } from 'react'
import UserProfile from './components/UserProfile/UserProfile'

function App() {
  const [users,setUsers] = useState([]);

  useEffect(() => {
    fetch('/data/users.json')
      .then(res => res.json())
      .then(data => {
        const allUsers = data.map(item => item.user);
        setUsers(allUsers);
      })
      .catch(err => console.error("Ошибка загрузки мока", err));
  }, []);
  if (users.length === 0) {
    return <div>Загрузка профилей...</div>;
  }
  return(
    <div className='container'>
    {users.map((user) => {
      return <UserProfile key={user.id} name={user.name} email={user.email} avatar={user.avatarUrl} bio={user.bio}  />
    })}
</div>
  )
}

export default App
