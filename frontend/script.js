document.getElementById('btnPy').onclick = async () => {
  const x = document.getElementById('num').value || 0;
  try {
    const res = await fetch(`http://localhost:5000/api/square?x=${encodeURIComponent(x)}`);
    const data = await res.json();
    document.getElementById('outPy').textContent = JSON.stringify(data, null, 2);
  } catch (err) {
    document.getElementById('outPy').textContent = String(err);
  }
};

document.getElementById('btnJava').onclick = async () => {
  const name = document.getElementById('name').value || '';
  const url = `http://localhost:8081/myapp/hello${name ? `?name=${encodeURIComponent(name)}` : ''}`;
  try {
    const res = await fetch(url);
    const data = await res.json();
    document.getElementById('outJava').textContent = JSON.stringify(data, null, 2);
  } catch (err) {
    document.getElementById('outJava').textContent = String(err);
  }
};
