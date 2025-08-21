import { useTheme } from "../config/useTheme";
import { colorSchemes } from "@/theme/colorSchemes";

const ThemeSelector = () => {
  const { themeKey, setTheme } = useTheme();

  return (
    <div className="flex flex-wrap gap-3 p-4">
      {Object.entries(colorSchemes).map(([key, scheme]) => (
        <button
          key={key}
          onClick={() => setTheme(key)}
          className={`px-4 py-2 rounded-md text-sm font-medium border ${
            themeKey === key
              ? "border-emerald-500 ring-2 ring-emerald-300"
              : "border-gray-300 hover:border-gray-500"
          }`}
        >
          {scheme.name}
        </button>
      ))}
    </div>
  );
};

export default ThemeSelector;
