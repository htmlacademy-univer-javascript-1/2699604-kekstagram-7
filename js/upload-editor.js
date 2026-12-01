const SCALE_MIN = 25;
const SCALE_MAX = 100;
const SCALE_STEP = 25;

const EFFECTS = {
  chrome: { filter: 'grayscale', min: 0, max: 1, step: 0.1, unit: '' },
  sepia: { filter: 'sepia', min: 0, max: 1, step: 0.1, unit: '' },
  marvin: { filter: 'invert', min: 0, max: 100, step: 1, unit: '%' },
  phobos: { filter: 'blur', min: 0, max: 3, step: 0.1, unit: 'px' },
  heat: { filter: 'brightness', min: 1, max: 3, step: 0.1, unit: '' },
};

const form = document.querySelector('.img-upload__form');
const image = form.querySelector('.img-upload__preview img');
const scaleValue = form.querySelector('.scale__control--value');
const scaleSmaller = form.querySelector('.scale__control--smaller');
const scaleBigger = form.querySelector('.scale__control--bigger');
const effectOptions = form.querySelector('.img-upload__effects');
const effectLevel = form.querySelector('.img-upload__effect-level');
const effectValue = form.querySelector('.effect-level__value');
const sliderElement = form.querySelector('.effect-level__slider');

let currentEffect;

const setScale = (value) => {
  const scale = Math.min(SCALE_MAX, Math.max(SCALE_MIN, value));
  scaleValue.value = `${scale}%`;
  image.style.transform = `scale(${scale / SCALE_MAX})`;
};

scaleSmaller.addEventListener('click', () => {
  setScale(parseInt(scaleValue.value, 10) - SCALE_STEP);
});

scaleBigger.addEventListener('click', () => {
  setScale(parseInt(scaleValue.value, 10) + SCALE_STEP);
});

window.noUiSlider.create(sliderElement, {
  range: { min: 0, max: 1 },
  start: 1,
  step: 0.1,
  connect: 'lower',
});

const slider = sliderElement.noUiSlider;

slider.on('update', (_values, handle, unencoded) => {
  if (currentEffect) {
    const value = unencoded[handle];
    effectValue.value = value;
    image.style.filter = `${currentEffect.filter}(${value}${currentEffect.unit})`;
  }
});

const setEffect = (name) => {
  currentEffect = EFFECTS[name];
  effectLevel.classList.toggle('hidden', !currentEffect);

  if (!currentEffect) {
    effectValue.value = '';
    image.style.removeProperty('filter');
    return;
  }

  slider.updateOptions({
    range: { min: currentEffect.min, max: currentEffect.max },
    step: currentEffect.step,
    start: currentEffect.max,
  });
};

effectOptions.addEventListener('change', (evt) => {
  if (evt.target.matches('.effects__radio')) {
    setEffect(evt.target.value);
  }
});

const resetUploadEditor = () => {
  setScale(SCALE_MAX);
  setEffect('none');
};

resetUploadEditor();

export { resetUploadEditor };
