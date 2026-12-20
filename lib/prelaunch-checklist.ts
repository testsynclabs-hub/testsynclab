/** Lead magnet: Pre-launch QA checklist. Used by the web page and to generate the PDF. */

export const CHECKLIST_TITLE = "Pre-launch QA checklist";
export const CHECKLIST_PDF = "/downloads/testsync-lab-pre-launch-qa-checklist.pdf";

export const prelaunchChecklist: { group: string; items: string[] }[] = [
  {
    group: "Accounts and login",
    items: [
      "Sign up with a new email, then confirm the verification email arrives and its link works.",
      "Log in, log out, and log in again on a second device.",
      "Reset a password end to end, including an expired or reused reset link.",
      "Try a wrong password several times and check the message and any lockout.",
      "Social or SSO login works, and an existing email doesn't create a duplicate account.",
    ],
  },
  {
    group: "Payments and checkout",
    items: [
      "Complete a purchase with every payment method you offer, in test mode.",
      "Use a declined test card and check the error is clear and nothing is charged.",
      "Apply a valid discount code, an expired one and one that shouldn't stack.",
      "Change quantity, remove items and return to the cart after leaving the page.",
      "Check taxes, shipping and totals for at least two addresses or countries.",
      "Confirm the order email, receipt and any webhook or stock update fire once, not twice.",
      "Refund or cancel a test order and check both sides update.",
    ],
  },
  {
    group: "Core journeys",
    items: [
      "Write down the 3 to 5 things users must be able to do, and test each one start to finish.",
      "Do each journey in the wrong order, skip steps and use the browser back button.",
      "Double-click or double-tap every button that saves, pays or sends.",
      "Leave a form half-filled, refresh, and check what's kept and what's lost.",
      "Check empty states: a new account with no data should still make sense.",
    ],
  },
  {
    group: "Devices and browsers",
    items: [
      "Test on at least one real iPhone and one real Android phone, not just a desktop resize.",
      "Check the latest Chrome, Safari, Firefox and Edge on desktop.",
      "Test a small phone screen and a large one: nothing cut off or overlapping.",
      "Rotate the phone and check layouts and open modals.",
      "Make sure the on-screen keyboard doesn't hide input fields or buttons.",
    ],
  },
  {
    group: "Mobile apps",
    items: [
      "Install from TestFlight or a Play internal test, not just a simulator.",
      "Deny then allow permissions (camera, location, notifications) and check the app copes.",
      "Push notifications arrive and open the right screen.",
      "Lose signal halfway through a task, then reconnect.",
      "Test in-app purchases and restore purchases with sandbox accounts.",
      "Give the store reviewer a working demo login and remove placeholder text.",
    ],
  },
  {
    group: "Forms, emails and content",
    items: [
      "Submit every form with valid data, empty fields, very long text and special characters.",
      "Every email you send has the right sender, subject, links and unsubscribe where needed.",
      "No broken links, placeholder text, test data or lorem ipsum anywhere.",
      "Page titles, favicon and social share previews look right.",
      "Legal pages exist and are linked: privacy policy, terms, cookies if you use them.",
    ],
  },
  {
    group: "Errors, speed and basics",
    items: [
      "Open a page that doesn't exist and check the 404 page.",
      "Check the browser console for errors on key pages.",
      "Key pages load reasonably on a phone over mobile data.",
      "Error and analytics tracking are on, and you can see a test event arrive.",
      "Backups and a quick rollback plan exist before launch day.",
    ],
  },
  {
    group: "Accessibility and security basics",
    items: [
      "Tab through key pages with no mouse: you can reach and use every control.",
      "Images have alt text and buttons have readable names.",
      "Text is readable against its background.",
      "Change an ID in the URL and make sure you can't see another user's data.",
      "Logging out actually ends the session, and old reset links stop working.",
    ],
  },
  {
    group: "Launch day",
    items: [
      "Re-run your core journeys on production right after release.",
      "Place one real low-value order or sign-up, then refund or delete it.",
      "Someone is watching errors, support inbox and payments for the first few hours.",
      "You know who decides on a rollback, and how to do it.",
    ],
  },
];
