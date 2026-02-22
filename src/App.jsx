import './App.css'

const people = ['Creola Katherine Johnson: mathematician',  'Mario José Molina-Pasquel Henríquez: chemist',  'Mohammad Abdus Salam: physicist',  'Percy Lavon Julian: chemist',  'Subrahmanyan Chandrasekhar: astrophysicist'];


function App() {
  return(
    <>
    <ul>
      {people.map((person) => <li>{person}</li>)}
    </ul>
    </>
  )
}

export default App
