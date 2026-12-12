(function initNetlifyIdentity() {
  if (!window.netlifyIdentity) {
    return;
  }

  // The Netlify Identity widget initialises itself on page load and handles
  // #invite_token, #recovery_token and #confirmation_token links on its own.
  // Do NOT call netlifyIdentity.init() or open() here for those tokens —
  // doing so creates a second widget instance and the invite form never shows.

  function redirectToAdmin() {
    if (window.location.pathname !== "/admin/") {
      window.location.href = "/admin/";
    }
  }

  // After a user accepts an invite, resets a password or logs in, send them
  // to the CMS.
  window.netlifyIdentity.on("login", function onLogin() {
    window.netlifyIdentity.close();
    redirectToAdmin();
  });
})();
