'use client';

import { createContext, useContext } from 'react';

const MediaConfigContext = createContext(null);

function MediaConfigProvider({ children, config }) {
  return (
    <MediaConfigContext.Provider value={config}>
      {children}
    </MediaConfigContext.Provider>
  );
}

const useMediaConfig = () => useContext(MediaConfigContext);

export { MediaConfigProvider, useMediaConfig };
