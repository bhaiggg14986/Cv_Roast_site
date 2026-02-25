const { execSync } = require('child_process');
const fs = require('fs');
try {
    const result = execSync('git push origin main', { encoding: 'utf-8', stdio: 'pipe' });
    fs.writeFileSync('push_error2.txt', result);
} catch (e) {
    fs.writeFileSync('push_error2.txt', e.stderr);
}
