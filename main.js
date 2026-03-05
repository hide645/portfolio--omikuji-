const btn = document.getElementById('btn');
const result = document.getElementById('result');

btn.addEventListener('click', () => {
  const list = ['大吉', '中吉', '小吉', '末吉', '凶'];
  const random = Math.floor(Math.random() * list.length);
  result.textContent = list[random];
});