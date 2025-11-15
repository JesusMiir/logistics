"use client";

/**
 * ----- USAGE -----
 *
 * A custom React hook for persisting state to localStorage with Zod schema validation.
 *
 * @param key - The localStorage key to store the value under
 * @param schema - A Zod schema to validate the stored value
 * @param defaultValue - The default value to use if nothing is stored or validation fails
 *
 * @returns A tuple [value, setValue] similar to useState
 *
 * EXAMPLE:
 *
 * import useLocalStorage from '@/hooks/use-local-storage'
 * import { z } from 'zod'
 *
 * // Define a schema for your data
 * const userPreferencesSchema = z.object({
 *   theme: z.enum(['light', 'dark']),
 *   language: z.string(),
 *   notifications: z.boolean()
 * })
 *
 * type UserPreferences = z.infer<typeof userPreferencesSchema>
 *
 * function MyComponent() {
 *   const [preferences, setPreferences] = useLocalStorage<UserPreferences>(
 *     'user-preferences',
 *     userPreferencesSchema,
 *     { theme: 'light', language: 'en', notifications: true }
 *   )
 *
 *   const toggleTheme = () => {
 *     setPreferences(prev => ({ ...prev, theme: prev.theme === 'light' ? 'dark' : 'light' }))
 *   }
 *
 *   return (
 *     <div>
 *       <p>Current theme: {preferences.theme}</p>
 *       <button onClick={toggleTheme}>Toggle Theme</button>
 *     </div>
 *   )
 * }
 *
 * FEATURES:
 * - Automatic localStorage persistence
 * - Schema validation with Zod
 * - Graceful error handling (falls back to default value)
 * - TypeScript support
 * - Debug logging in development
 */

import * as z from "zod";
import {
  useState,
  useEffect,
  useRef,
  type Dispatch,
  type SetStateAction,
} from "react";

export default function useLocalStorage<T>(
  key: string,
  schema: z.ZodSchema,
  defaultValue: T
): [T, Dispatch<SetStateAction<T>>] {
  const [value, setValue] = useState(defaultValue);
  const hasInitializedRef = useRef(false);

  // On first mount, see if there is a value in localStorage
  useEffect(() => {
    // Prevent multiple readings
    if (hasInitializedRef.current === true) return;

    // Read initial value of local storage
    try {
      const lsValue = localStorage.getItem(key);

      // If nothing in localStorage
      if (!lsValue) {
        log(key, `stored value was null. using defaultValue`);
        return;
      }

      // Try to parse and set
      const v = JSON.parse(lsValue);
      schema.parse(v);
      setValue(v);
    } catch (error) {
      log(key, `failed reading`, error);
    } finally {
      hasInitializedRef.current = true;
    }
  }, []);

  // On state change, save to localStorage
  useEffect(() => {
    // Don't write if the state has not yet been initialized
    if (hasInitializedRef.current === false) return;

    // Save
    const stringified = JSON.stringify(value);
    localStorage.setItem(key, stringified);
  }, [value]);

  return [value, setValue];
}

// ----- helper -----

function log(key: string, ...args: any[]) {
  const style =
    "background-color: lightgreen; color: darkgreen; display: inline-block; padding: 2px;";
  console.log(`%c useLocalStorage("${key}")`, style, ...args);
}
