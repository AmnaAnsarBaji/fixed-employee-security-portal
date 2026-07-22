function runReportScript() {
  const src = document.getElementById('reportScript').value;
  const result = "Custom script execution is disabled for security reasons.";

  document.getElementById('reportResult').innerText = result;
}

function evalReport() {
  const expr = document.getElementById('reportEval').value;
 
  const result = "Expression evaluation is disabled for security reasons.";

  document.getElementById('reportEvalResult').innerText = result;
}