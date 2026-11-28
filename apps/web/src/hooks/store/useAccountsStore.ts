import { create } from 'zustand';
import type { Account, AccountStatus } from '@claude-office/shared';

type AccountsState = {
  accounts: Account[];
  statuses: Record<string, AccountStatus>;
  loaded: boolean;
  open: boolean;
  error: string | null;
  pending: boolean;
  openAccounts: () => void;
  close: () => void;
  setAccounts: (accounts: Account[]) => void;
  setStatuses: (list: AccountStatus[]) => void;
  setError: (message: string) => void;
  clearError: () => void;
  startPending: () => void;
};

export const useAccountsStore = create<AccountsState>((set) => ({
  accounts: [],
  statuses: {},
  loaded: false,
  open: false,
  error: null,
  pending: false,
  openAccounts: () => set({ open: true, error: null }),
  close: () => set({ open: false, error: null }),
  setAccounts: (accounts) => set({ accounts, loaded: true, pending: false, error: null }),
  setStatuses: (list) =>
    set({ statuses: Object.fromEntries(list.map((status) => [status.accountId, status])) }),
  setError: (error) => set({ error, pending: false }),
  clearError: () => set({ error: null }),
  startPending: () => set({ pending: true, error: null }),
}));
