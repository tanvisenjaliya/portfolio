"use client";

import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
} from "react";
import { ThemeProvider } from "next-themes";
import { MotionConfig } from "framer-motion";

interface SkillFilterContextValue {
  selectedSkill: string | null;
  selectedUsedIn: string[];
  selectSkill: (name: string | null, usedIn?: string[]) => void;
}

const SkillFilterContext = createContext<SkillFilterContextValue>({
  selectedSkill: null,
  selectedUsedIn: [],
  selectSkill: () => {},
});

interface CommandMenuContextValue {
  open: boolean;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

const CommandMenuContext = createContext<CommandMenuContextValue>({
  open: false,
  setOpen: () => {},
});

export function useSkillFilter() {
  return useContext(SkillFilterContext);
}

export function useCommandMenu() {
  return useContext(CommandMenuContext);
}

export function Providers({ children }: { children: React.ReactNode }) {
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);
  const [selectedUsedIn, setSelectedUsedIn] = useState<string[]>([]);
  const [commandOpen, setCommandOpen] = useState(false);

  const selectSkill = useCallback((name: string | null, usedIn: string[] = []) => {
    setSelectedSkill((prev) => {
      if (name === null || prev === name) {
        setSelectedUsedIn([]);
        return null;
      }
      setSelectedUsedIn(usedIn);
      return name;
    });
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <ThemeProvider
      attribute="data-theme"
      defaultTheme="light"
      enableSystem={false}
      disableTransitionOnChange={false}
    >
      <MotionConfig reducedMotion="user">
        <SkillFilterContext.Provider
          value={{ selectedSkill, selectedUsedIn, selectSkill }}
        >
          <CommandMenuContext.Provider
            value={{ open: commandOpen, setOpen: setCommandOpen }}
          >
            {children}
          </CommandMenuContext.Provider>
        </SkillFilterContext.Provider>
      </MotionConfig>
    </ThemeProvider>
  );
}
