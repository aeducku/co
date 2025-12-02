import { useState, useEffect } from 'react';
import './ColorPicker.css';

function ColorPicker() {
  const [color, setColor] = useState('red');

  useEffect(() => {
    console.log('Selected color:', color);
  }, [color]);

  return (
    <div className="color-picker">
      <div
        className="color-picker__preview"
        style={{ backgroundColor: color }}
      />

      <div className="color-picker__buttons">
        <button
          type="button"
          className={
            `color-picker__button color-picker__button--red` +
            (color === 'red' ? ' color-picker__button--active' : '')
          }
          onClick={() => setColor('red')}
        >
          red
        </button>

        <button
          type="button"
          className={
            `color-picker__button color-picker__button--green` +
            (color === 'green' ? ' color-picker__button--active' : '')
          }
          onClick={() => setColor('green')}
        >
          green
        </button>

        <button
          type="button"
          className={
            `color-picker__button color-picker__button--blue` +
            (color === 'blue' ? ' color-picker__button--active' : '')
          }
          onClick={() => setColor('blue')}
        >
          blue
        </button>
      </div>
    </div>
  );
}

export default ColorPicker;
