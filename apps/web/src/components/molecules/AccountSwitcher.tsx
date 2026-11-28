import { useRef, useState } from 'react';
import Dropdown from 'react-bootstrap/Dropdown';
import OverlayTrigger from 'react-bootstrap/OverlayTrigger';
import Tooltip from 'react-bootstrap/Tooltip';
import type { Account, AccountStatus } from '@claude-office/shared';
import { useAccountsStore } from '@/hooks/store/useAccountsStore';
import { wsClientService } from '@/services/ws-client.service';

const LABEL = 'Switch account';

function accountName(account: Account): string {
  return account.name ?? 'Default';
}

function statusLine(status: AccountStatus | undefined): string | null {
  if (status?.state === 'logged_in') return status.email ?? null;
  if (status?.state === 'logged_out') return 'Logged out';
  return null;
}

export function AccountSwitcher() {
  const accounts = useAccountsStore((state) => state.accounts);
  const statuses = useAccountsStore((state) => state.statuses);
  const openAccounts = useAccountsStore((state) => state.openAccounts);
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const active = accounts.find((account) => account.isActive);

  function manage(): void {
    openAccounts();
    wsClientService.send({ type: 'account_list' });
  }

  return (
    <Dropdown
      align="end"
      show={open}
      onToggle={setOpen}
      onKeyDown={(event) => {
        if (event.key === 'Escape' && open) {
          event.nativeEvent.stopPropagation();
          setOpen(false);
          toggleRef.current?.focus();
        }
      }}
    >
      <OverlayTrigger placement="bottom" overlay={<Tooltip>{LABEL}</Tooltip>}>
        <Dropdown.Toggle ref={toggleRef} variant="outline-secondary" aria-label={LABEL}>
          <i className="bi bi-person me-2" aria-hidden="true" />
          {active ? accountName(active) : 'Accounts'}
        </Dropdown.Toggle>
      </OverlayTrigger>
      <Dropdown.Menu>
        {accounts.map((account) => {
          const line = statusLine(statuses[account.id]);
          return (
            <Dropdown.Item
              key={account.id}
              active={false}
              onClick={() =>
                !account.isActive &&
                wsClientService.send({ type: 'account_switch', accountId: account.id })
              }
            >
              <div className="d-flex align-items-center gap-2">
                <div className="flex-grow-1">
                  <div>{accountName(account)}</div>
                  {line && <div className="small text-body-secondary">{line}</div>}
                </div>
                {account.isActive && <i className="bi bi-check-lg" aria-label="Active" />}
              </div>
            </Dropdown.Item>
          );
        })}
        {accounts.length > 0 && <Dropdown.Divider />}
        <Dropdown.Item onClick={manage}>Manage accounts…</Dropdown.Item>
      </Dropdown.Menu>
    </Dropdown>
  );
}
