const SCALE_STEP = 25;
const MIN_SCALE = 25;
const MAX_SCALE = 100;
const EFFECTS = {
  chrome: {filter: 'grayscale', min: 0, max: 1, step: 0.1, unit: ''},
  sepia: {filter: 'sepia', min: 0, max: 1, step: 0.1, unit: ''},
  marvin: {filter: 'invert', min: 0, max: 100, step: 1, unit: '%'},
  phobos: {filter: 'blur', min: 0, max: 3, step: 0.1, unit: 'px'},
  heat: {filter: 'brightness', min: 1, max: 3, step: 0.1, unit: ''}
};

const form = document.querySelector('.img-upload__form');
const preview = form.querySelector('.img-upload__preview img');
const scaleInput = form.querySelector('.scale__control--value');
const smallerButton = form.querySelector('.scale__control--smaller');
const biggerButton = form.querySelector('.scale__control--bigger');
const effects = form.querySelector('.effects');
const effectLevel = form.querySelector('.img-upload__effect-level');
const effectInput = form.querySelector('.effect-level__value');
const slider = form.querySelector('.effect-level__slider');
let currentEffect = 'none';

const setScale = (value) => {
  scaleInput.value = `${value}%`;
  preview.style.transform = `scale(${value / 100})`;
};

smallerButton.addEventListener('click', () => {
  setScale(Math.max(MIN_SCALE, parseInt(scaleInput.value, 10) - SCALE_STEP));
});

biggerButton.addEventListener('click', () => {
  setScale(Math.min(MAX_SCALE, parseInt(scaleInput.value, 10) + SCALE_STEP));
});

noUiSlider.create(slider, {
  range: {min: 0, max: 1},
  start: 1,
  step: 0.1,
  connect: 'lower'
});

slider.noUiSlider.on('update', () => {
  const effect = EFFECTS[currentEffect];
  if (!effect) {
    preview.style.filter = '';
    effectInput.value = '';
    return;
  }
  const value = Number(slider.noUiSlider.get());
  effectInput.value = value;
  preview.style.filter = `${effect.filter}(${value}${effect.unit})`;
});

const setEffect = (name) => {
  currentEffect = name;
  const effect = EFFECTS[name];
  effectLevel.classList.toggle('hidden', !effect);
  if (effect) {
    slider.noUiSlider.updateOptions({
      range: {min: effect.min, max: effect.max},
      start: effect.max,
      step: effect.step
    });
  } else {
    preview.style.filter = '';
    effectInput.value = '';
  }
};

effects.addEventListener('change', (evt) => {
  if (evt.target.matches('.effects__radio')) {
    setEffect(evt.target.value);
  }
});

const resetImageEditor = () => {
  setScale(MAX_SCALE);
  setEffect('none');
};

resetImageEditor();

export {resetImageEditor};
