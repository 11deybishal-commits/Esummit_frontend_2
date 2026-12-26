let enteredHome = false;

export function hasEnteredHomeSession() {
  return enteredHome;
}

export function markHomeEntered() {
  enteredHome = true;
}
