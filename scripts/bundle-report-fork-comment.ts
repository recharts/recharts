/**
 * Writes the PR comment for the bundle report of a pull request from a fork.
 * Run by .github/workflows/bundle-report-fork-comment.yml, without installing dependencies.
 *
 * Usage:
 *   node scripts/bundle-report-fork-comment.ts <report.json> <comment.md>
 *
 * The rest comes from the environment variables read below.
 */
import fs from 'node:fs';
import { renderForkComment } from '../bundle-report/src/report.ts';

function readEnv(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Set the ${name} environment variable.`);
  }
  return value;
}

const [reportFile, commentFile] = process.argv.slice(2);
if (reportFile == null || commentFile == null) {
  throw new Error('Pass the report to read and the comment file to write.');
}

const comment = renderForkComment(JSON.parse(fs.readFileSync(reportFile, 'utf-8')), {
  repository: readEnv('REPOSITORY'),
  number: Number(readEnv('PR_NUMBER')),
  headSha: readEnv('HEAD_SHA'),
  baseRef: readEnv('BASE_REF'),
  runId: Number(readEnv('RUN_ID')),
  artifactId: Number(readEnv('ARTIFACT_ID')),
});
fs.writeFileSync(commentFile, comment);
