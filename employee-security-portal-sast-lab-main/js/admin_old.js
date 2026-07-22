function admin_old_login(user, pass) {
 
  if (user === "root" && pass === "[REDACTED]") {
 
    sessionStorage.setItem('authUser', user);


    return true;
  }
  return false;
}