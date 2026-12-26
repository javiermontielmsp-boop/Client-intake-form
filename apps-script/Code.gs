var RECIPIENT = "Montiel.ryan@gmail.com";

function authorizeEmailSending() {
  MailApp.getRemainingDailyQuota();
}

function doPost(e) {
  var fields = e && e.parameter ? e.parameter : {};
  if (fields._honey) {
    return resultPage(false, "Submission could not be accepted. Please try again.");
  }

  var required = [
    "First name",
    "Last name",
    "Email",
    "Phone",
    "Street address",
    "City",
    "State",
    "ZIP",
    "Agreed to disclosures",
    "Electronic signature"
  ];
  for (var i = 0; i < required.length; i++) {
    if (!fields[required[i]] || !String(fields[required[i]]).trim()) {
      return resultPage(false, "Some required information is missing. Return to the form and try again.");
    }
    if (String(fields[required[i]]).length > 500) {
      return resultPage(false, "A response is too long. Return to the form and try again.");
    }
  }

  var email = String(fields.Email).trim();
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return resultPage(false, "Enter a valid email address and try again.");
  }
  if (fields["Agreed to disclosures"] !== "Yes") {
    return resultPage(false, "Agreement to the disclosures is required.");
  }

  var labels = required.slice(0, 8).concat(["Electronic signature"]);
  var body = labels.map(function (label) {
    return label + ": " + String(fields[label]).trim();
  }).join("\n");
  body += "\nAgreed to disclosures: Yes";

  try {
    MailApp.sendEmail({
      to: RECIPIENT,
      replyTo: email,
      subject: "New American Ionics client intake",
      body: body
    });
  } catch (error) {
    return resultPage(false, "We could not send your application. Please contact American Ionics and try again later.");
  }

  return resultPage(true, "Your application was sent. Thank you.");
}

function resultPage(success, message) {
  var color = success ? "#1d7a4d" : "#b3261e";
  var safeMessage = escapeHtml(message);
  var html = '<!doctype html><html lang="en"><meta charset="utf-8">' +
    '<meta name="viewport" content="width=device-width,initial-scale=1">' +
    '<title>American Ionics intake</title>' +
    '<style>body{font:16px/1.5 system-ui,sans-serif;margin:3rem auto;padding:0 1rem;' +
    'max-width:36rem;color:#12222e}h1{color:' + color + ';font-size:1.5rem}</style>' +
    '<h1>' + safeMessage + '</h1><p>You can close this tab and return to the intake form.</p></html>';
  return HtmlService.createHtmlOutput(html);
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, function (character) {
    return {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    }[character];
  });
}
