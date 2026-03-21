/**
 * SchoolConfigContext
 * -------------------
 * Loads configuration from /school.config.json at runtime and exposes it
 * to the entire React tree via the useSchoolConfig() hook.
 *
 * Configurable values:
 *   - projectName    : Displayed in the header, sidebar, login page, and browser tab.
 *   - backgroundImage: Used as the full-screen background on the login page.
 *
 * To customise for a different school, edit public/school.config.json — no
 * source-code changes are required.
 */

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

/** Shape of the configuration object */
export interface SchoolConfig {
  projectName: string;
  backgroundImage: string;
}

/** Sensible defaults while the JSON file is being fetched */
const DEFAULT_CONFIG: SchoolConfig = {
  projectName: 'School ERP',
  backgroundImage: '/school_bg.jpg',
};

const SchoolConfigContext = createContext<SchoolConfig>(DEFAULT_CONFIG);

/**
 * Wraps the application and provides school configuration to all children.
 * Fetches /school.config.json once on mount.
 */
export function SchoolConfigProvider({ children }: { children: ReactNode }) {
  const [config, setConfig] = useState<SchoolConfig>(DEFAULT_CONFIG);

  useEffect(() => {
    fetch('/school.config.json')
      .then((res) => {
        if (!res.ok) throw new Error('Config fetch failed');
        return res.json();
      })
      .then((data: Partial<SchoolConfig>) => {
        setConfig((prev) => ({ ...prev, ...data }));

        // Update the browser tab title dynamically
        if (data.projectName) {
          document.title = data.projectName;
        }
      })
      .catch((err) => {
        console.warn('Could not load school.config.json, using defaults.', err);
      });
  }, []);

  return (
    <SchoolConfigContext.Provider value={config}>
      {children}
    </SchoolConfigContext.Provider>
  );
}

/**
 * Hook to access school configuration anywhere in the component tree.
 *
 * @example
 * const { projectName, backgroundImage } = useSchoolConfig();
 */
export function useSchoolConfig() {
  return useContext(SchoolConfigContext);
}
