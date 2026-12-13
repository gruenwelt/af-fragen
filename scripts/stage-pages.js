// Stage only the current build. Preserve the Pages domain and keep the old
// directory available for rollback until the replacement succeeds.
import { cpSync, mkdtempSync, renameSync, rmSync, writeFileSync } from 'node:fs';
import './check-build.js';

const temp = mkdtempSync('.pages-');
cpSync('build', temp + '/next', { recursive: true });
cpSync('docs/CNAME', temp + '/next/CNAME');
writeFileSync(temp + '/next/.nojekyll', '');
renameSync('docs', temp + '/previous');
try {
	renameSync(temp + '/next', 'docs');
} catch (error) {
	renameSync(temp + '/previous', 'docs');
	throw error;
}
rmSync(temp, { recursive: true });
