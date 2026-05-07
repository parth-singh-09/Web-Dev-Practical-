import { useTheme } from "./context/ThemeContext";

function App() {
  const { isDark, toggleTheme } = useTheme();

  return (
    <div>
      <button onClick={toggleTheme}>
        {isDark ? "Dark" : "Light"}
      </button>
    </div>
  );
}

export default App;