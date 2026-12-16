// exercises.html?id=<drawing id> shows that one drawing.
const img = document.getElementById('img');
const none = () => { img.hidden = true; document.getElementById('status').hidden = false; };
const id = new URLSearchParams(location.search).get('id') || '';

if (/^[a-z0-9-]+$/.test(id)) {
  img.onerror = none;
  img.src = 'art/svg/' + id + '.svg';
  img.hidden = false;
} else none();
