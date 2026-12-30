/** Runs before the page is drawn, so someone who has already chosen never sees the question appear and vanish. */
export const consentScript = `try{if(/^(accepted|rejected)$/.test(localStorage.getItem("crisp_consent_v1")))document.documentElement.dataset.consentKnown=""}catch(e){}`;
