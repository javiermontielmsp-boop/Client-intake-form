# Google Apps Script email receiver

This receiver sends the form's non-sensitive intake fields to
`Montiel.ryan@gmail.com`. It does not collect Social Security Numbers or ID
images.

## Deploy it

1. Sign in to the Google account that should authorize sending the email, then
   open [Google Apps Script](https://script.google.com/).
2. Create a new project and replace the contents of `Code.gs` with the code in
   this directory.
3. Run `authorizeEmailSending` in the Apps Script editor and approve the
   requested email permission.
4. Select **Deploy > New deployment**, choose **Web app**, set **Execute as**
   to your account, and set access to **Anyone** so clients can submit the form.
5. Deploy, then copy the web app URL ending in `/exec`. Share that URL with the
   person updating the client portal so it can be connected to the form.

The live form remains on its existing email service until the deployed web app
URL is connected and published. Do not share the deployment's `/dev` test URL.
