const { execSync } = require('child_process');
try {
    const result = execSync('git push origin main', { encoding: 'utf-8', stdio: 'pipe' });
    console.log('SUCCESS', result);
} catch (e) {
    console.log('ERR', e.stderr);
}
