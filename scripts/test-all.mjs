import { runGameplayTests } from './test-gameplay.mjs';
import { runUiTests } from './test-ui.mjs';
import { runMultiplayerTests } from './test-multiplayer.mjs';
import { runServerTests } from './test-server.mjs';

const suites = [
    await runGameplayTests(),
    await runUiTests(),
    await runMultiplayerTests(),
    await runServerTests()
];

const totalPassed = suites.reduce((s, x) => s + x.passed, 0);
const totalTests = suites.reduce((s, x) => s + x.total, 0);
const totalFailed = suites.reduce((s, x) => s + x.failed, 0);

console.log('\n========================================');
console.log(`ALL SUITES: ${totalPassed}/${totalTests} PASSED${totalFailed ? ` (${totalFailed} FAILED)` : ' — ALL GREEN'}`);
console.log('========================================');
process.exit(totalFailed ? 1 : 0);
