# Google Apps Script email receiver

This receiver sends the form's non-sensitive intake fields to
`Montiel.ryan@gmail.com`. It does not collect Social Security Numbers or ID
images.

## Deployment

The intake form posts directly to the deployed web app. The deployment must
execute as the Google account that authorized `MailApp`, and access must allow
anyone to submit. If a new Apps Script deployment URL is created, update the
form's `action` URL to match it.

To update the receiver, edit `Code.gs` in the Apps Script project and create a
new web app deployment version. Do not use a `/dev` test URL for the public
form.
