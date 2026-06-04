import { Link } from "react-router-dom";

const exercises = [
  { path: "/exercise-1", title: "Exercise 1", text: "State variables, view addition, pure addition" },
  { path: "/exercise-2", title: "Exercise 2", text: "Ether and wei converter" },
  { path: "/exercise-3", title: "Exercise 3", text: "String management with GestionChaines" },
  { path: "/exercise-4", title: "Exercise 4", text: "Positive number verification" },
  { path: "/exercise-5", title: "Exercise 5", text: "Even or odd number verification" },
  { path: "/exercise-6", title: "Exercise 6", text: "Dynamic uint array management" },
  { path: "/exercise-7", title: "Exercise 7", text: "OOP inheritance with Rectangle" },
  { path: "/exercise-8", title: "Exercise 8", text: "Payment reception and withdrawal" },
];

function Home() {
  return (
    <div className="page-stack">
      <header className="page-header home-header">
        <div>
          <p className="eyebrow">Home</p>
          <h2>Choose a Solidity exercise</h2>
          <p>Each page connects to its deployed contract and exposes the required functions through a graphical interface.</p>
        </div>
      </header>

      <nav className="exercise-grid" aria-label="Exercise menu">
        {exercises.map((exercise) => (
          <Link className="exercise-card" key={exercise.path} to={exercise.path}>
            <span>{exercise.title}</span>
            <strong>{exercise.text}</strong>
          </Link>
        ))}
      </nav>
    </div>
  );
}

export default Home;
