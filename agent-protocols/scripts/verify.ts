/**
 * Agent-protocols verify helper.
 *
 * Commands:
 *   verify (default) — runs typecheck, lint, test in sequence, prints a
 *     structured PASS/FAIL report, and exits non-zero on any failure (phase 6).
 *   drift — prints changed files (git status/diff) for working-memory ledger
 *     drift detection (working-memory.mdc).
 *
 * Usage:
 *   npx tsx .cursor/rules/agent-protocols/scripts/verify.ts [verify|drift]
 *
 * Gate commands are configured in the GATES array below. Update them to match
 * your project's typecheck/lint/test commands (also update project-adapter.mdc).
 *
 * The package manager is auto-detected: pnpm-lock.yaml → pnpm, yarn.lock → yarn,
 * otherwise npm.
 */
import { spawnSync } from 'node:child_process';
import { existsSync } from 'node:fs';

/** One verification gate. */
interface Gate {
  readonly name: string;
  readonly command: string;
  readonly args: readonly string[];
}

/** Result of running one gate. */
interface GateResult {
  readonly name: string;
  readonly passed: boolean;
  readonly code: number | null;
}

/** Detect the project's package manager from lock files. */
const detectPm = (): string => {
  if (existsSync('pnpm-lock.yaml')) return 'pnpm';
  if (existsSync('yarn.lock')) return 'yarn';
  return 'npm';
};

const pm = detectPm();

/**
 * Gates to run. Update command/args to match your project's scripts.
 * The package manager is injected automatically.
 *
 * Default assumes scripts named "typecheck", "lint", "test:ci" in package.json.
 * Common alternatives:
 *   - npm:  { command: 'npm', args: ['run', 'typecheck'] }
 *   - npx:  { command: 'npx', args: ['tsc', '--noEmit'] }
 *   - yarn: { command: 'yarn', args: ['tsc'] }
 */
const GATES: readonly Gate[] = [
  { name: 'typecheck', command: pm, args: ['run', 'typecheck'] },
  { name: 'lint', command: pm, args: ['run', 'lint'] },
  { name: 'test', command: pm, args: ['run', 'test:ci'] },
];

/**
 * Run a command inheriting stdio (output is visible immediately).
 * shell: true — needed for correct npm/pnpm/yarn invocation on Windows.
 */
const run = (command: string, args: readonly string[]): number | null => {
  const result = spawnSync(command, [...args], { stdio: 'inherit', shell: true });
  return result.status;
};

/** Capture stdout of a command as a string (used for git drift commands). */
const capture = (command: string, args: readonly string[]): string => {
  const result = spawnSync(command, [...args], { encoding: 'utf8', shell: true });
  return (result.stdout ?? '').trim();
};

/** Run all gates in sequence and print a structured report. */
const verify = (): number => {
  console.log(`Package manager detected: ${pm}\n`);
  const results: GateResult[] = [];

  for (const gate of GATES) {
    const invocation = `${gate.command} ${gate.args.join(' ')}`;
    console.log(`\n=== gate: ${gate.name} (${invocation}) ===`);
    const code = run(gate.command, gate.args);
    results.push({ name: gate.name, passed: code === 0, code });
  }

  console.log('\n================ VERIFY REPORT ================');
  for (const r of results) {
    const status = r.passed ? 'PASS' : 'FAIL';
    const suffix = r.passed ? '' : ` (exit ${r.code ?? 'null'})`;
    console.log(`  [${status}] ${r.name}${suffix}`);
  }

  const allPassed = results.every((r) => r.passed);
  console.log(`  overall: ${allPassed ? 'PASS' : 'FAIL'}`);
  console.log('==============================================\n');

  if (!allPassed) {
    console.log('Gate failed. Task is NOT done — see 07-reflect-retry.mdc.');
  }
  return allPassed ? 0 : 1;
};

/**
 * Print changed files (working tree + index) and diff names vs HEAD.
 * Used to detect ledger drift in working memory.
 */
const drift = (): number => {
  const status = capture('git', ['status', '--porcelain']);
  const diffNames = capture('git', ['diff', '--name-only', 'HEAD']);

  console.log('================ DRIFT REPORT ================');
  if (status.length === 0) {
    console.log('  Working tree is clean — no changed files.');
  } else {
    console.log('  Changed/untracked files (git status --porcelain):');
    for (const line of status.split('\n')) {
      console.log(`    ${line}`);
    }
  }
  if (diffNames.length > 0) {
    console.log('\n  Files with diff vs HEAD (re-read before trusting the ledger):');
    for (const name of diffNames.split('\n')) {
      console.log(`    ${name}`);
    }
  }
  console.log('==============================================\n');
  return 0;
};

const main = (): number => {
  const mode = process.argv[2] ?? 'verify';
  switch (mode) {
    case 'verify':
      return verify();
    case 'drift':
      return drift();
    default:
      console.error(`Unknown command: ${mode}. Available: verify | drift`);
      return 2;
  }
};

process.exit(main());
