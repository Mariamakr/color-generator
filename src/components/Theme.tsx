
import chroma from 'chroma-js';
import styles from './PaletteDispay.module.css';
import Button from '@mui/material/Button';
import React from "react";

interface ThemeProps {
    baseColor: string;
}

const Theme: React.FC<ThemeProps> = ({ baseColor }) => {
    let colors: string[] = [];
    let error: string | null = null;

    try {
        if (!chroma.valid(baseColor)) {
            throw new Error('Invalid base color format.');
        }
        const base = chroma(baseColor);
        const complementary = base.set('hsl.h', '+180');

        colors = [
        // ...existing code...
           base.hex(),
           complementary.hex(),
           base.luminance(0.3).hex(),
           base.luminance(0.6).hex(),
           complementary.luminance(0.5).hex()
       ];
    } catch (e) {
        console.error('Error generating palette:', e);
        error = e instanceof Error ? e.message: 'Could not generate color. Please ensure that hex code is valid.';
        colors = Array(5).fill('#cccccc')
    }

        const ButtonColor = colors[0] || '#cccccc';


    return(
        <div className={styles.paletteContainer}
        //  style={{ backgroundColor: colors[0] || '#cccccc' }}
         >
            {error && <p className={styles.errorMessage}>{error}</p>}
            <div className= {styles.colorGrid}>
                {colors[0] && (
                    <div className={styles.colorSwatchContainer}>
                        <Button 
                        href="https://google.com"
                        target="_blank"
                          onClick={() => console.log('you clicked me')}
                          variant="contained" 
                          style={{ backgroundColor: ButtonColor, color: '#fff' }}>Change Color</Button>
                        <span className={styles.colorHex}>{colors[0]}</span>      
                    </div>
                )}
            </div>
        </div>
    )
};

export default Theme;