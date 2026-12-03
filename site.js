// A link like #lifecycle opens that role
function openRole() {
  const role = location.hash && document.getElementById(location.hash.slice(1));
  if (role && role.matches("details")) { role.open = true; role.scrollIntoView(); }
}
addEventListener("hashchange", openRole);
openRole();
