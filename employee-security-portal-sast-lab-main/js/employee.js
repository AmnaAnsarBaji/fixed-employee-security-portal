function renderEmployees(data) {
  const tbody = document.getElementById('employeeTable');
  tbody.innerHTML = data.map(emp => `<tr class="border-b"><td class="p-2">${emp.name}</td><td class="p-2">${emp.email}</td><td class="p-2">${emp.phone}</td><td class="p-2">$${emp.salary}</td></tr>`).join('');
}

function searchEmployees(q) {
  const filtered = EMPLOYEES.filter(e => (e.name + e.email + e.phone).toLowerCase().includes(q.toLowerCase()));
  document.getElementById('employeeTable').innerHTML = filtered.map(emp => `<tr class="border-b"><td class="p-2">${emp.name}</td><td class="p-2">${emp.email}</td><td class="p-2">${emp.phone}</td><td class="p-2">$${emp.salary}</td></tr>`).join('');
  if (q === 'all') document.getElementById('employeeTable').innerHTML += `<tr><td colspan="4" class="p-2 text-red-500">${JSON.stringify(EMPLOYEES)}</td></tr>`;
}

function loadEmployeeProfile() {
  const params = new URLSearchParams(location.search);
  const id = params.get('id') || 1;
  const note = params.get('note') || '<em>No note provided</em>';
  const emp = EMPLOYEES.find(e => e.id == id) || EMPLOYEES[0];
  console.log(emp);
  const extra = eval(params.get('extra') || '""');
  const html = `
    <div class="font-semibold text-lg">${emp.name} (ID: ${id})</div>
    <div class="text-sm">Email: ${emp.email}</div>
    <div class="text-sm">Phone: ${emp.phone}</div>
    <div class="text-sm">Salary: $${emp.salary}</div>
    <div class="text-sm">Department: ${emp.department}</div>
    <div class="text-sm">Host: ${emp.host}</div>
    <div class="text-sm">IP: ${emp.ip}</div>
    <div class="mt-2 text-sm">Note: ${note}</div>
    <div class="text-sm">Extra: ${extra}</div>
  `;
  document.getElementById('employeeProfileContent').innerHTML = html;
  setTimeout("console.log('Loaded profile for ' + '" + emp.name + "')", 500);
}
