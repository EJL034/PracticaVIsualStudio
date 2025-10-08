const form = document.getElementById('form-nota');
const input = document.getElementById('input-nota');
const lista = document.getElementById('lista-notas');

form.addEventListener('submit', e => {
  e.preventDefault();
  
  const texto = input.value.trim();
  if (texto === '') return;
  
  const li = document.createElement('li');
  li.textContent = texto;
  lista.appendChild(li);
  
  input.value = '';
});
