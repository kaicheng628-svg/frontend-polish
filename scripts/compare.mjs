import { readFileSync, writeFileSync } from 'node:fs';
import zlib from 'node:zlib';

function readPng(file) {
  const data = readFileSync(file);
  const invalid = new Error('请提供完整的 PNG 截图。');
  if (data.length < 57 || data.subarray(0, 16).toString('hex') !== '89504e470d0a1a0a0000000d49484452') throw invalid;
  const width = data.readUInt32BE(16), height = data.readUInt32BE(20);
  if (!width || !height || width > 0x7fffffff || height > 0x7fffffff) throw invalid;
  const chunks = [data.subarray(0, 8)];
  let hasPixels = false;
  for (let i = 8; i + 12 <= data.length;) {
    const end = i + 12 + data.readUInt32BE(i);
    const type = data.toString('ascii', i + 4, i + 8);
    if (end > data.length) throw invalid;
    if (zlib.crc32 && zlib.crc32(data.subarray(i + 4, end - 4)) !== data.readUInt32BE(end - 4)) throw invalid;
    // Omit text and EXIF metadata, which can include local paths.
    if (!['tEXt', 'zTXt', 'iTXt', 'eXIf'].includes(type)) chunks.push(data.subarray(i, end));
    if (type === 'IDAT' && end > i + 12) hasPixels = true;
    if (type === 'IEND' && end === i + 12 && hasPixels)
      return { width, height, src: 'data:image/png;base64,' + Buffer.concat(chunks).toString('base64') };
    i = end;
  }
  throw invalid;
}

function render(before, after) {
  const { width, height } = before;
  return `<!doctype html>
<html lang="zh-CN">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; img-src data:; style-src 'unsafe-inline'; script-src 'unsafe-inline'">
<title>改前与改后</title>
<style>
* { box-sizing: border-box }
body { margin: 0; background: #f5f6f8; color: #20232a; font: 14px system-ui, sans-serif }
header { display: flex; align-items: center; justify-content: center; gap: 4px; padding: 12px }
button { font: inherit; color: inherit; border: 0; background: none; padding: 0 18px; height: 44px; border-radius: 7px; cursor: pointer }
button:hover { background: #e5e8ed }
button[aria-pressed=true] { background: #252932; color: white }
main { position: relative; overflow: hidden; margin: auto; width: min(100%, ${width}px); background: white; --split: 50% }
@media (min-width: 720px) {
  main { max-width: max(420px, calc((100svh - 88px) * ${width} / ${height})) }
}
img { display: block; width: 100%; height: auto; clip-path: inset(0 0 0 var(--split)) }
img:first-child { position: absolute; inset: 0; clip-path: inset(0 calc(100% - var(--split)) 0 0) }
input { appearance: none; position: absolute; inset: 0; width: 100%; height: 100%; margin: 0; opacity: 0; cursor: ew-resize; touch-action: pan-y pinch-zoom }
input::-webkit-slider-thumb { appearance: none; width: 1px; height: 1px }
input::-moz-range-thumb { width: 1px; height: 1px; border: 0 }
main:focus-within { outline: 3px solid #2364cc; outline-offset: -3px }
i { position: absolute; inset: 0 auto 0 var(--split); transform: translateX(-50%); width: 2px; background: white; box-shadow: 0 0 3px #000a; pointer-events: none }
i::after { content: '↔'; position: absolute; top: 50%; left: 50%; transform: translate(-50%,-50%); background: white; border-radius: 50%; box-shadow: 0 1px 6px #0004; text-align: center; width: 34px; font: 20px/34px system-ui }
</style>
<header>
  <button value="100">改前</button><button value="50">对比</button><button value="0">改后</button>
</header>
<main>
  <img alt="改前" src="${before.src}">
  <img alt="改后" src="${after.src}">
  <input type="range" value="50" aria-label="左右拖动或按方向键调整改前画面占比">
  <i aria-hidden="true"></i>
</main>
<script>
const slider = document.querySelector('input');
const buttons = document.querySelectorAll('button');
function update() {
  const value = slider.valueAsNumber;
  slider.parentElement.style.setProperty('--split', value + '%');
  slider.setAttribute('aria-valuetext', '改前 ' + value + '%，改后 ' + (100 - value) + '%');
  const split = value > 0 && value < 100;
  document.querySelector('i').hidden = !split;
  for (const button of buttons) button.setAttribute('aria-pressed', Number(button.value) === (split ? 50 : value));
}
for (const button of buttons) button.onclick = () => { slider.value = button.value; update(); };
slider.oninput = update;
update();
</script>
</html>`;
}

try {
  const [left, right, output] = process.argv.slice(2);
  if (process.argv.length !== 5 || !/\.html?$/i.test(output))
    throw new Error('用法：node compare.mjs before.png after.png comparison.html');
  const before = readPng(left), after = readPng(right);
  if (before.width !== after.width || before.height !== after.height)
    throw new Error(`截图尺寸不同：${before.width}×${before.height} 和 ${after.width}×${after.height}。请用相同视口和缩放重新截图。`);
  writeFileSync(output, render(before, after), { flag: 'wx' });
} catch (error) {
  if (error.code === 'EEXIST') console.error('输出文件已存在，请换一个文件名。');
  else if (error.code) console.error('无法读写文件，请检查文件路径与权限。', error.code);
  else console.error(error.message);
  process.exitCode = 1;
}
