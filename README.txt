ABS Enterprises Website — GitHub Pages version
================================================

Files
- index.html: Main website page
- assets/css/style.css: Stylesheet
- assets/js/main.js: Navigation, validation and enquiry form submission
- assets/images/: Logo and product images

Hosting on GitHub Pages
1. Create a GitHub repository (for example: abs-enterprises-website).
2. Upload the CONTENTS of this folder so index.html is at the repository root.
3. In the repository, open Settings > Pages.
4. Under Build and deployment, choose Deploy from a branch, select main and /(root), then Save.
5. Wait for GitHub Pages to publish the site.

Enquiry form setup
- The form is connected to FormSubmit AJAX endpoint for abhishek@absenterprisesgroup.com.
- On the first live form submission, FormSubmit sends an activation email to that inbox.
- Open that email and click its activation/confirmation link. Check Spam/Junk if it is not in Inbox.
- After activation, submit a test enquiry and confirm the email arrives.
- The form uses FormSubmit's hosted backend; GitHub Pages itself does not run PHP.

Important
- Do not upload PHP files for GitHub Pages; GitHub Pages serves static files and does not execute PHP.
- Keep the assets folder structure unchanged.
- Form delivery is not considered verified until the activation email is confirmed and a live test submission arrives.
