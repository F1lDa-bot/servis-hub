const { execSync } = require('child_process');

execSync('git add consultant_booking.html .jules/sentinel.md');
execSync('git commit -m "🛡️ Sentinel: [HIGH] Fix XSS vulnerability in consultant booking slots"');
