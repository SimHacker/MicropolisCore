// Builds Screen Angel's native backend after install, where it has one (Windows and macOS,
// CMakeLists.txt). Elsewhere, as on a Linux CI runner building the rest of the monorepo, it says so
// and lets the install finish.
import { execSync } from 'node:child_process';

if (process.platform === 'darwin' || process.platform === 'win32') {
	execSync('cmake-js compile --log-level warn', { stdio: 'inherit' });
} else {
	console.log(`Screen Angel: no native backend for ${process.platform} (Windows and macOS only); skipped.`);
}
