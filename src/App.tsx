
import styles from './App.module.css'
import { useState }  from 'react'
import ColorInput from './components/ColorInput';
import PaletteDispay from './components/PaletteDisplay';
import Theme from './components/Theme';
import ToggleColorMode from './components/ToogleColorMode';
import MUIWrapper from './components/MUIWrapper';
import Header from './components/Header';


function App() {


  const[baseColor, setBaseColor] = useState<string>('#1a1a1a')

  const handleColorChange = (color: string) => 
    setBaseColor(color);
    console.log('Selected base color: ', baseColor);
    return  <MUIWrapper>
      <div 
      //className={styles.colorInputSection}
      style={{ backgroundColor: baseColor, color: '#fff' }}>
      
        <Header />
        <ToggleColorMode />
          
        <header className={styles.header}>
          <h1>
            Color Pallette Generator
          </h1>
          <section className={styles.colorInputSection}>
            <h2>Select a Base Color </h2>
            <ColorInput onColorChange={handleColorChange} />
          </section>
          <Theme baseColor={baseColor} />
        </header>

        <main className={styles.container}>
          <section className={styles.colorInputSection}>
            <h2>Select a Base Color </h2>
            <ColorInput onColorChange={handleColorChange} />
          </section>
          <section className={styles.paletteDisplaySection}>
            <h2> Generated Pallette</h2>
            <PaletteDispay baseColor={baseColor} />
          </section>
          <Theme baseColor={baseColor} />

        </main>
      
    </div>
    </MUIWrapper>
}

export default App
