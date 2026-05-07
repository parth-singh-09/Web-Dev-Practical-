import { useTheme } from "../context/ThemeContext";

function Navbar() {
  const { isDark, toggleTheme } = useTheme();

  return (
    <nav>
      <button onClick={toggleTheme}>
        {isDark ? "Dark" : "Light"}
      </button>
    </nav>
  );
}

export default Navbar;