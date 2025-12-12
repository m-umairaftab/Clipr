import { useTheme } from "next-themes";
import { Button } from "./Button";

function ToggleButton() {
  const { theme, setTheme } = useTheme();

  return (
    <Button
      size={"sm"}
      variant={"theme"}
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
    >
      {theme === "dark" ? "🌙" : "☀️"}
    </Button>
  );
}

export default ToggleButton;