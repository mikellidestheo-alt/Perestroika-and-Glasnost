import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App';
import { NoWebGL } from './ui/NoWebGL';
import './styles.css';

/** The office is drawn in 3D. Without WebGL the page would stay black, so say what is wrong instead. */
function has3D(): boolean {
  try {
    const gl = document.createElement('canvas').getContext('webgl2');
    gl?.getExtension('WEBGL_lose_context')?.loseContext();
    return !!gl;
  } catch {
    return false;
  }
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>{has3D() ? <App /> : <NoWebGL />}</StrictMode>,
);
