import type { ChildProcess } from 'node:child_process';

export type ClaudeCliResult = {
  code: number | null;
  signal: string | null;
  timedOut: boolean;
  stdout: string;
};

export type ClaudeCliHandle = {
  child: ChildProcess;
  done: Promise<ClaudeCliResult>;
  kill: () => void;
};

export type ClaudeCliOptions = {
  timeoutMs: number;
  onStdoutLine?: (line: string) => void;
};
