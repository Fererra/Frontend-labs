import { useState } from 'react';

const IMAGE_SRC =
  'https://karpaty.guide/wp-content/uploads/2025/06/vodospad-probij-yaremche-3-1290x1290.jpg';
const IMAGE_ALT = 'Водоспад Пробій, м. Яремче';
const DEFAULT_WIDTH = 600;
const MIN_WIDTH = 200;
const MAX_WIDTH = 1200;
const STEP = 100;

function Image() {
  const [width, setWidth] = useState(DEFAULT_WIDTH);
  const hasImage = width !== null;

  const addImage = () => setWidth(DEFAULT_WIDTH);
  const enlarge = () => setWidth(Math.min(width + STEP, MAX_WIDTH));
  const shrink = () => setWidth(Math.max(width - STEP, MIN_WIDTH));
  const removeImage = () => setWidth(null);

  return (
    <div className="image-block">
      <a
        href="https://yaremcha-miskrada.gov.ua/"
        target="_blank"
        rel="noreferrer"
        title="Офіційний сайт Яремчанської міської ради"
      >
        {hasImage && <img src={IMAGE_SRC} alt={IMAGE_ALT} width={width} className="photo" />}
      </a>
      <p className="hint">{hasImage ? `Ширина зображення: ${width} px` : 'Зображення видалено.'}</p>

      <div className="buttons">
        <button onClick={addImage} disabled={hasImage}>
          Додати
        </button>
        <button onClick={enlarge} disabled={!hasImage || width >= MAX_WIDTH}>
          Збільшити
        </button>
        <button onClick={shrink} disabled={!hasImage || width <= MIN_WIDTH}>
          Зменшити
        </button>
        <button onClick={removeImage} disabled={!hasImage}>
          Видалити
        </button>
      </div>
    </div>
  );
}

export default Image;
