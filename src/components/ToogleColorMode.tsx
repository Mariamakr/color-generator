// import Box from '@mui/material/Box';
// import RadioGroup from '@mui/material/RadioGroup';
// import Radio from '@mui/material/Radio';
// import FormControl from '@mui/material/FormControl';
// import FormControlLabel from '@mui/material/FormControlLabel';
// import FormLabel from '@mui/material/FormLabel';
// import { ThemeProvider, createTheme, useColorScheme } from '@mui/material/styles';
// import styles from '../App.module.css';


// function ToggleColorMode() {
//   const { mode, setMode } = useColorScheme();
//   if (!mode) {
//     return null;
//   }
//   return (
    
//     <ThemeProvider theme={theme}>

//     <Box
//       sx={{
//         display: 'flex',
//         width: '100%',
//         alignItems: 'center',
//         justifyContent: 'center',
//         bgcolor: 'background.default',
//         color: 'text.primary',
//         borderRadius: 1,
//         p: 3,
//         minHeight: '56px',
//       }}
//     >    

//       <FormControl className={styles.container}>
//         <FormLabel id="demo-theme-toggle">Theme</FormLabel>
//         <RadioGroup
//           aria-labelledby="demo-theme-toggle"
//           className={styles.toogle}
//           name="theme-toggle"
//           // row
//           value={mode}
//           onChange={(event) =>
//             setMode(event.target.value as 'system' | 'light' | 'dark')
//           }
//         >
//           <FormControlLabel className={styles.container} value="system" control={<Radio />} label="System" />
//           <FormControlLabel className={styles.container} value="light" control={<Radio />} label="Light" />
//           <FormControlLabel className={styles.container} value="dark" control={<Radio />} label="Dark" />
//         </RadioGroup>
//       </FormControl>
//     </Box>
//     </ThemeProvider>
//     );

 

// }

// const theme = createTheme({
//   colorSchemes: {
//     dark: true,
//   },
// });

// export default ToggleColorMode;

import RadioGroup from '@mui/material/RadioGroup';
import Radio from '@mui/material/Radio';
import FormControl from '@mui/material/FormControl';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormLabel from '@mui/material/FormLabel';
import { useColorScheme } from '@mui/material/styles';

function ToggleColorMode() {
  const { mode, setMode } = useColorScheme();
  if (!mode) return null;

  return (
    <FormControl>
      <FormLabel>Theme</FormLabel>
      <RadioGroup
        row
        value={mode}
        onChange={(e) => setMode(e.target.value as 'system' | 'light' | 'dark')}
      >
        <FormControlLabel value="system" control={<Radio />} label="System" />
        <FormControlLabel value="light"  control={<Radio />} label="Light" />
        <FormControlLabel value="dark"   control={<Radio />} label="Dark" />
      </RadioGroup>
    </FormControl>
  );
}

export default ToggleColorMode;