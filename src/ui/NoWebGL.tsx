/** Shown instead of the game when the browser cannot draw 3D graphics. */
export function NoWebGL() {
  return (
    <div className="app">
      <div className="overlay intro">
        <div className="sheet intro-sheet" role="alert">
          <h1>Кабинет Генерального секретаря</h1>
          <p>
            Игре нужна 3D-графика (WebGL), но в этом браузере она выключена или недоступна. Откройте игру в новой версии
            Chrome, Safari, Edge или Firefox или на другом устройстве.
          </p>
          <p lang="en">
            This game needs 3D graphics (WebGL), which are switched off or not available in this browser. Please open it in
            an up-to-date Chrome, Safari, Edge or Firefox, or on another device.
          </p>
        </div>
      </div>
    </div>
  );
}
