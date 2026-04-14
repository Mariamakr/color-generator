import {
  AppBar,
  Box,
  IconButton,
  Toolbar,
  Typography,
  useTheme,
} from "@mui/material";
import React, { useState } from "react";
import { MUIWrapperContext } from "./MUIWrapper";
import styles from '../App.module.css';
import ToggleColorMode from "./ToogleColorMode";



export default function Header() {
  const theme = useTheme();
  const muiUtils = React.useContext(MUIWrapperContext);
    const[baseColor, setBaseColor] = useState<string>('#1a1a1a')
  
    const handleColorChange = (color: string) => 
      setBaseColor(color);
      console.log('Selected base color: ', baseColor);
  return (
    <Box className={styles.toogle}>
      <AppBar position="static" color="default">
        <Toolbar sx={{ height: 80 }}>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            Color Palette Generator
          </Typography>
          <IconButton
            sx={{ fontSize: "1rem" }}
            onClick={muiUtils.toggleColorMode}
            color="inherit"
            disableTouchRipple
            disableRipple
          >
            {theme.palette.mode === "dark" ? (
              <span role="img" aria-label="sun">
                Go Light ☀️
              </span>
            ) : (
              <span role="img" aria-label="moon">
                Go Dark 🌚
              </span>
            )}
          </IconButton>
        </Toolbar>
      </AppBar>
    </Box>
  );
}