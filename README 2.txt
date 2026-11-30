Upload analytics-v53.js to the GitHub repository root. Edit existing index.html and insert the following immediately before </body>, after booking-v51.js:
<script src="analytics-v53.js"></script>
Commit. No other website files need changing.
In GA4 Enhanced measurement settings, disable Form interactions and outbound clicks (custom events cover these; avoids sending contact link details). Disable site search if enabled. Mark generate_lead as a key event. Test in Realtime after accepting analytics; reject in a fresh private session and verify no analytics requests. generate_lead uses the existing FormSubmit success redirect, not independently verified email delivery. Review privacy notice and retention settings before launch.
