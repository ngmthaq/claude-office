import { spawn } from 'node:child_process';
import { existsSync } from 'node:fs';
import { createRequire } from 'node:module';
import { AUTH_KILL_GRACE_MS } from '@/configs/auth.config.ts';
import type {
  ClaudeCliHandle,
  ClaudeCliOptions,
  ClaudeCliResult,
} from '@/dtos/claude-cli-run.dto.ts';

const SDK_PACKAGE = '@anthropic-ai/claude-agent-sdk';
const BINARY_NOT_FOUND = 'Claude binary not found.';
const STDOUT_MAX_CHARS = 1024 * 1024;

export class ClaudeCliRepository {
  private binaryPath: string | null | undefined;

  run(
    args: string[],
    env: NodeJS.ProcessEnv,
    options: ClaudeCliOptions,
  ): ClaudeCliHandle | { error: string } {
    const binary = this.resolveBinary();
    if (!binary) return { error: BINARY_NOT_FOUND };

    const child = spawn(binary, args, {
      env,
      stdio: ['ignore', 'pipe', 'pipe'],
      shell: false,
    });
    let timedOut = false;
    let stdout = '';
    let pending = '';
    let killTimer: NodeJS.Timeout | undefined;

    const kill = (): void => {
      if (child.exitCode !== null || child.signalCode !== null || killTimer) return;
      child.kill('SIGTERM');
      killTimer = setTimeout(() => child.kill('SIGKILL'), AUTH_KILL_GRACE_MS);
      killTimer.unref();
    };
    const timeoutTimer = setTimeout(() => {
      timedOut = true;
      kill();
    }, options.timeoutMs);
    timeoutTimer.unref();

    child.stdout.setEncoding('utf8');
    child.stdout.on('data', (chunk: string) => {
      if (stdout.length < STDOUT_MAX_CHARS) stdout += chunk;
      if (!options.onStdoutLine) return;
      pending += chunk;
      const lines = pending.split('\n');
      pending = lines.pop() ?? '';
      for (const line of lines) options.onStdoutLine(line);
    });
    child.stderr.resume();

    const done = new Promise<ClaudeCliResult>((resolve) => {
      const finish = (code: number | null, signal: string | null): void => {
        clearTimeout(timeoutTimer);
        if (killTimer) clearTimeout(killTimer);
        if (options.onStdoutLine && pending) options.onStdoutLine(pending);
        resolve({ code, signal, timedOut, stdout });
      };
      child.once('error', () => finish(null, null));
      child.once('close', finish);
    });

    return { child, done, kill };
  }

  private resolveBinary(): string | null {
    if (this.binaryPath !== undefined) return this.binaryPath;
    this.binaryPath = ClaudeCliRepository.findBinary();
    return this.binaryPath;
  }

  private static findBinary(): string | null {
    let sdkRequire: NodeJS.Require;
    try {
      const selfRequire = createRequire(import.meta.url);
      sdkRequire = createRequire(selfRequire.resolve(SDK_PACKAGE));
    } catch {
      return null;
    }
    const exe = process.platform === 'win32' ? '.exe' : '';
    for (const name of ClaudeCliRepository.packageNames()) {
      try {
        const path = sdkRequire.resolve(`${name}/claude${exe}`);
        if (existsSync(path)) return path;
      } catch {
        continue;
      }
    }
    return null;
  }

  private static packageNames(): string[] {
    const { platform, arch } = process;
    if (platform !== 'linux') return [`${SDK_PACKAGE}-${platform}-${arch}`];
    const report = process.report?.getReport() as
      { header?: { glibcVersionRuntime?: string } } | undefined;
    const musl = report?.header?.glibcVersionRuntime === undefined;
    const base = `${SDK_PACKAGE}-linux-${arch}`;
    return musl ? [`${base}-musl`, base] : [base, `${base}-musl`];
  }
}
