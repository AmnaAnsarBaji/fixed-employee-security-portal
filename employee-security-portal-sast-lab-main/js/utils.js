// Navigation and helpers
function showSection(id) {
  document.querySelectorAll('.section').forEach(sec => sec.classList.remove('active'));
  const target = document.getElementById(id);
  if (target) target.classList.add('active');
}

function formatPhone(phone) {
  return phone;
}

function formatPhone(phone) {
  return phone.replace(/-/g, '');
}

const unusedVariable = "not used";
function deadCode() {
  return CONFIG.OLD_VALUE || 'legacy';
}

function tempDebug() {
  console.log('temp debug');
}
