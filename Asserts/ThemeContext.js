// // ThemeContext.js
// import React, { createContext, useState, useEffect } from 'react';
// import { Appearance } from 'react-native';

// export const ThemeContext = createContext();

// export const ThemeProvider = ({ children }) => {
//   const colorScheme = Appearance.getColorScheme();
//   const [theme, setTheme] = useState(colorScheme || 'light');

//   useEffect(() => {
//     const subscription = Appearance.addChangeListener(({ colorScheme }) => {
//       setTheme(colorScheme);
//     });

//     return () => subscription.remove();
//   }, []);

//   const toggleTheme = () => {
//     setTheme(prev => (prev === 'light' ? 'dark' : 'light'));
//   };

//   return (
//     <ThemeContext.Provider value={{ theme, toggleTheme }}>
//       {children}
//     </ThemeContext.Provider>
//   );
// };


// Asserts/ThemeContext.js
import React, { createContext, useState, useEffect } from 'react';
import { Appearance } from 'react-native';

export const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const systemTheme = Appearance.getColorScheme();
  const [theme, setTheme] = useState(systemTheme || 'light');

  const toggleTheme = () => {
    setTheme(prev => (prev === 'light' ? 'dark' : 'light'));
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};
