const SCALE_MIN = 25;
const SCALE_MAX = 100;
const SCALE_STEP = 25;

const ORIGINAL_EFFECT = 'none';
const SLIDER_OPTIONS = {
  range: { min: 0, max: 1 },
  start: 1,
  step: 0.1,
  connect: 'lower',
};

const EFFECTS = {
  chrome: { filter: 'grayscale', min: 0, max: 1, step: 0.1, unit: '' },
  sepia: { filter: 'sepia', min: 0, max: 1, step: 0.1, unit: '' },
  marvin: { filter: 'invert', min: 0, max: 100, step: 1, unit: '%' },
  phobos: { filter: 'blur', min: 0, max: 3, step: 0.1, unit: 'px' },
  heat: { filter: 'brightness', min: 1, max: 3, step: 0.1, unit: '' },
};

const formElement = document.querySelector('.img-upload__form');
const imageElement = formElement.querySelector('.img-upload__preview img');
const scaleValueElement = formElement.querySelector('.scale__control--value');
const scaleSmallerElement = formElement.querySelector('.scale__control--smaller');
const scaleBiggerElement = formElement.querySelector('.scale__control--bigger');
const effectOptionsElement = formElement.querySelector('.img-upload__effects');
const effectLevelElement = formElement.querySelector('.img-upload__effect-level');
const effectValueElement = formElement.querySelector('.effect-level__value');
const sliderElement = formElement.querySelector('.effect-level__slider');

let currentEffect;

const setScale = (value) => {
  const scale = Math.min(SCALE_MAX, Math.max(SCALE_MIN, value));
  scaleValueElement.value = `${scale}%`;
  imageElement.style.transform = `scale(${scale / SCALE_MAX})`;
};

const onScaleSmallerClick = () => {
  setScale(parseInt(scaleValueElement.value, 10) - SCALE_STEP);
};

const onScaleBiggerClick = () => {
  setScale(parseInt(scaleValueElement.value, 10) + SCALE_STEP);
};

const onSliderUpdate = (values, handle, rawValues) => {
  if (currentEffect) {
    const value = rawValues[handle];
    effectValueElement.value = value;
    imageElement.style.filter = `${currentEffect.filter}(${value}${currentEffect.unit})`;
  }
};

const setEffect = (name) => {
  currentEffect = EFFECTS[name];
  effectLevelElement.classList.toggle('hidden', !currentEffect);

  if (!currentEffect) {
    effectValueElement.value = '';
    imageElement.style.removeProperty('filter');
    return;
  }

  sliderElement.noUiSlider.updateOptions({
    range: { min: currentEffect.min, max: currentEffect.max },
    step: currentEffect.step,
    start: currentEffect.max,
  });
};

const onEffectChange = (evt) => {
  if (evt.target.matches('.effects__radio')) {
    setEffect(evt.target.value);
  }
};

const resetUploadEditor = () => {
  setScale(SCALE_MAX);
  setEffect(ORIGINAL_EFFECT);
};

const startUploadEditor = () => {
  resetUploadEditor();
  scaleSmallerElement.addEventListener('click', onScaleSmallerClick);
  scaleBiggerElement.addEventListener('click', onScaleBiggerClick);
  effectOptionsElement.addEventListener('change', onEffectChange);
  if (!sliderElement.noUiSlider) {
    window.noUiSlider.create(sliderElement, { ...SLIDER_OPTIONS });
    sliderElement.noUiSlider.on('update', onSliderUpdate);
  }
};

const stopUploadEditor = () => {
  scaleSmallerElement.removeEventListener('click', onScaleSmallerClick);
  scaleBiggerElement.removeEventListener('click', onScaleBiggerClick);
  effectOptionsElement.removeEventListener('change', onEffectChange);
  sliderElement.noUiSlider.destroy();
  resetUploadEditor();
};

export { startUploadEditor, stopUploadEditor };
