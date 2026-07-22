function loadDashboard() {
  document.getElementById('employeeCount').innerText = EMPLOYEES.length;

  const params = new URLSearchParams(location.search);
  const msg = params.get('msg') || 'Quarterly patch freeze ends soon.';

  // Prevent XSS
  document.getElementById('announcements').textContent = msg;

  // Replace unsafe document.write()
  const alert = params.get('alert');
  if (alert) {
    const div = document.createElement("div");
    div.className = "text-xs text-slate-400";
    div.textContent = "Rendered via: " + alert;
    document.body.appendChild(div);
  }
}