import './App.css'
import teamsData from './CollegeBasketballTeams.json'

// Telling TypeScript what to expect a Team to be:
interface TeamProperties {
  school: string;
  name: string; // No idea why the mascot field is called 'name' instead of mascot?
  city: string;
  state: string;
}

// Header Components
function Header() {
  return (
    <>
      <header>
        <h1>College Basketball Sports Directory</h1>
        <h3>A list of college basketball teams, their mascots, and locations.</h3>
      </header>
    </>
  );
}

// TeamCard Components
function TeamCard({school, name, city, state}: TeamProperties) {
  return (
    <>
      <div className="team-card">
        <h2>{school}</h2>
        <p><strong>Mascot:</strong> {name}</p>
        <p><strong>Location:</strong> {city}, {state}</p>
      </div>
    </>
  );
}

// TeamList Components
function TeamList() {
  return (
    <>
      <div className="team-list">
        {
          teamsData.teams.map((singleTeam, index) => (
            <TeamCard key={index} {...singleTeam} />
          ))
        }
      </div>
    </>
  );
}

// Display all Visual Components
function App() {
  return (
    <>
      <div className="app-container">
        <div>
          <Header />
        </div>
        <div>
          <TeamList />
        </div>
      </div>
    </>
  )
}

export default App
