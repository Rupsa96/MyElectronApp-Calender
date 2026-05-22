function UpdateCalendar() {
  const date = new Date();
  const day = date.getDate();
  const month = date.toLocaleString('default', { month: 'long' });
  document.getElementById('day').textContent = day;
  document.getElementById('month').textContent = month;
}

UpdateCalendar();