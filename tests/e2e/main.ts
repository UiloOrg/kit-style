import {
  DEFAULT_UILO_STYLE_MODE,
  getStyleMode,
  setStyleMode,
} from '@uilo/kit-style';

const output = (id: string): HTMLElement => {
  const element = document.getElementById(id);
  if (!element) throw new Error(`缺少元素 ${id}`);
  return element;
};

const write = (id: string, text: string): void => {
  const element = output(id);
  element.textContent = text;
  element.dataset.state = 'ready';
};

const tokensOk = (): boolean => {
  const style = getComputedStyle(document.documentElement);
  return (
    style.getPropertyValue('--uilo-color-action-primary').trim() !== '' &&
    style.getPropertyValue('--uilo-color-scrollbar-thumb').trim() !== '' &&
    style.getPropertyValue('--uilo-scrollbar-size').trim() !== ''
  );
};

const focusOk = (): string => {
  const ringWidth = getComputedStyle(document.documentElement)
    .getPropertyValue('--uilo-focus-ring-width')
    .trim();
  const button = document.createElement('button');
  button.className = 'u-button';
  button.textContent = 'focus';
  document.body.append(button);
  button.focus();
  const outline = getComputedStyle(button).outlineStyle;
  button.remove();
  return `${ringWidth}|${outline}`;
};

const scrollbarOk = (): string => {
  const plain = document.createElement('div');
  const thin = document.createElement('div');
  thin.setAttribute('data-uilo-scrollbar', 'thin');
  document.body.append(plain, thin);
  const plainWidth = getComputedStyle(plain).scrollbarWidth;
  const thinWidth = getComputedStyle(thin).scrollbarWidth;
  plain.remove();
  thin.remove();
  return `${plainWidth}|${thinWidth}`;
};

const cssCase = (): void => {
  const root = document.documentElement;
  root.removeAttribute('data-uilo-style');

  const plain = document.createElement('div');
  const button = document.createElement('button');
  button.className = 'u-button';
  document.body.append(plain, button);
  const plainBefore = getComputedStyle(plain).boxSizing;
  const buttonScope = getComputedStyle(button).boxSizing;
  plain.remove();
  button.remove();

  root.setAttribute('data-uilo-style', 'global');
  const globalBox = document.createElement('div');
  document.body.append(globalBox);
  const plainGlobal = getComputedStyle(globalBox).boxSizing;
  globalBox.remove();
  root.removeAttribute('data-uilo-style');

  const checks = [
    tokensOk(),
    plainBefore === 'content-box',
    buttonScope === 'border-box',
    plainGlobal === 'border-box',
  ].join('|');
  write('result-css', `${checks}|${focusOk()}|${scrollbarOk()}`);
};

const apiCase = (): void => {
  const root = document.documentElement;
  root.removeAttribute('data-uilo-style');
  const initial = `${DEFAULT_UILO_STYLE_MODE}|${getStyleMode()}`;
  const restoreDefault = setStyleMode('global');
  const applied = getStyleMode();
  restoreDefault();
  const cleared = root.hasAttribute('data-uilo-style');

  root.setAttribute('data-uilo-style', 'global');
  const restorePrevious = setStyleMode('scoped');
  const scoped = getStyleMode();
  restorePrevious();
  const restored = root.getAttribute('data-uilo-style');
  root.removeAttribute('data-uilo-style');
  write(
    'result-api',
    `${initial}|${applied}|${cleared}|${scoped}|${restored}`,
  );
};

output('check-css').addEventListener('click', cssCase);
output('call-api').addEventListener('click', apiCase);
