import { useEffect, useState } from "react";
import "./App.css";
import User from "./components/User";
import Counter from "./components/Counter";

function App() {
  const [users, setUsers] = useState([
    { name: "Runes", mail: "runedrummer81@gmail.com" },
  ]);
  console.log(users);

  useEffect(() => {
    // Fetch data from API
    fetchUsers();
  }, []);

  async function fetchUsers() {
    const response = await fetch(
      "https://raw.githubusercontent.com/cederdorff/race/master/data/users.json"
    );
    const data = await response.json();
    setUsers(data);
  }

  return (
    <main className="app">
      <h1>
        <Users></Users>
      </h1>

      <section className="grid">
        {users.map((user) => (
          <User
            key={user.id}
            name={user.name}
            mail={user.mail}
            image={user.image}
          />
        ))}
      </section>
    </main>
  );
}

export default App;
