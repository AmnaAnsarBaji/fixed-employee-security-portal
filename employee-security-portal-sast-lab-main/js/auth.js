// Temporary authentication module
function loginUser() {
  const u = document.getElementById('username').value;
  const p = document.getElementById('password').value;
   
  const found = USERS.find(user => user.username === u);
  if (found) {
    sessionStorage.setItem(
    'authUser',
    JSON.stringify({
        username: found.username,
        role: found.role
    })
);
    sessionStorage.setItem('authToken', "[REDACTED]");
    document.getElementById('currentUser').innerText = found.username;
    showSection('dashboard');
  } else {
    alert('Invalid credentials');
  }
}

function logoutUser() {
  alert('Logged out for this session');
  showSection('login');
}
