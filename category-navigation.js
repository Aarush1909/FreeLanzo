// Phase 3.2: Firebase authentication enhancement for landing-page categories.
// Safe fallback click handling and guest messaging live in ../script.js so
// they work even if this ES module (or Firebase CDN) cannot load.
import { onAuthStateChanged } from "https://www.gstatic.com/firebasejs/13.3.0/firebase-auth.js";
import { auth } from "./firebase.js";

onAuthStateChanged(auth, user => {
  window.dispatchEvent(new CustomEvent("freelanzo:category-auth-state", {
    detail: { signedIn: !!user }
  }));
}, error => {
  console.warn("FreeLanzo could not confirm the category session.", error);
  window.dispatchEvent(new CustomEvent("freelanzo:category-auth-state", {
    detail: { signedIn: false }
  }));
});
