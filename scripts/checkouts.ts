/**
 * Builds other commits next to this checkout, for the reports that compare two of them:
 * scripts/bundle-report.ts and scripts/perf-report.ts.
 */
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

export function run(command: string, args: ReadonlyArray<string>, cwd: string, env?: NodeJS.ProcessEnv): void {
  console.log(`$ ${command} ${args.join(' ')}${cwd === repoRoot ? '' : `  (in ${cwd})`}`);
  // npm is a .cmd file on Windows, and execFileSync can only start those through cmd.exe
  const [file, fileArgs] =
    command === 'npm' && process.platform === 'win32' ? ['cmd.exe', ['/c', command, ...args]] : [command, args];
  execFileSync(file, fileArgs, { cwd, stdio: 'inherit', env: env ?? process.env });
}

export function git(args: ReadonlyArray<string>): string {
  return execFileSync('git', args, { cwd: repoRoot, encoding: 'utf-8' }).trim();
}

export function tryGit(args: ReadonlyArray<string>): string | null {
  try {
    return git(args);
  } catch {
    return null;
  }
}

export function readVersion(packageJson: string | null): string | undefined {
  if (packageJson == null) {
    return undefined;
  }
  const { version } = JSON.parse(packageJson);
  return typeof version === 'string' ? version : undefined;
}

/** A name for a commit: its package.json version, which many commits share, and its short hash. */
export function describeCommit(sha: string): string {
  const version = readVersion(tryGit(['show', `${sha}:package.json`]));
  return version == null ? sha.slice(0, 7) : `${version} (${sha.slice(0, 7)})`;
}

/** @param ref anything git understands: a commit hash, a branch, a tag such as v3.11.0 */
export function resolveCommit(ref: string): string {
  return git(['rev-parse', '--verify', `${ref}^{commit}`]);
}

/** The commit where this branch forked from main. */
export function resolveDefaultBase(): string {
  const mergeBase = tryGit(['merge-base', 'HEAD', 'origin/main']) ?? tryGit(['merge-base', 'HEAD', 'main']);
  if (mergeBase == null) {
    throw new Error('Cannot find where this branch forked from main. Pass --base <ref> or --no-base.');
  }
  return mergeBase;
}

/**
 * Checks a commit out into a temporary git worktree, builds its es6 output, and removes it all again
 * once `callback` is done. The worktree shares the node_modules of this checkout when both have the same
 * package-lock.json, otherwise it installs its own.
 */
export async function withBuiltCommit<T>(
  sha: string,
  label: string,
  callback: (packageRoot: string) => T | Promise<T>,
): Promise<T> {
  const worktree = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'recharts-report-')));
  try {
    run('git', ['worktree', 'add', '--detach', worktree, sha], repoRoot);
    const commitPackageLock = tryGit(['show', `${sha}:package-lock.json`]);
    const ownPackageLock = fs.readFileSync(path.join(repoRoot, 'package-lock.json'), 'utf-8').trim();
    if (commitPackageLock === ownPackageLock) {
      console.log(`${label} has the same package-lock.json; sharing node_modules.`);
      // A junction because Windows needs extra rights for a symlink. Other systems ignore the type.
      fs.symlinkSync(path.join(repoRoot, 'node_modules'), path.join(worktree, 'node_modules'), 'junction');
    } else {
      console.log(`${label} has a different package-lock.json; installing its dependencies.`);
      // --include=dev because npm leaves them out when NODE_ENV is production, which building with Vite sets.
      run('npm', ['ci', '--include=dev', '--ignore-scripts', '--no-audit', '--no-fund'], worktree);
    }
    run('npm', ['run', 'build-es6'], worktree);
    return await callback(worktree);
  } finally {
    tryGit(['worktree', 'remove', '--force', worktree]);
    fs.rmSync(worktree, { recursive: true, force: true });
  }
}
