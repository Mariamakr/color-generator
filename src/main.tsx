import * as ReactDOM from 'react-dom/client';
import * as React from 'react';
import './index.css';
import App from './App.tsx';
import { ThemeProvider, createTheme, StyledEngineProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';

const theme = createTheme({
  colorSchemes: { dark: true },
});

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <StyledEngineProvider injectFirst>
      {/* <ThemeProvider theme={theme}> */}
        <CssBaseline />   
        {/* applies background/color to <body> */}
        <App />
      {/* </ThemeProvider> */}
    </StyledEngineProvider>
  </React.StrictMode>,
);