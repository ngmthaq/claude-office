import { useState } from 'react';
import Badge from 'react-bootstrap/Badge';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import ListGroup from 'react-bootstrap/ListGroup';
import { ExternalLink } from '@/components/atoms/ExternalLink';
import { ACCOUNT_NAME_MAX, type Account, type AccountStatus } from '@claude-office/shared';

type AccountRowProps = {
  account: Account;
  status?: AccountStatus;
  disabled: boolean;
  onRename: (accountId: string, name: string) => void;
  onRemove: (account: Account) => void;
  onLogin: (accountId: string) => void;
  onCancelLogin: (accountId: string) => void;
  onLogout: (account: Account) => void;
};

function StatusLine({ status }: { status?: AccountStatus }) {
  const state = status?.state ?? 'unknown';
  return (
    <small className="text-body-secondary text-truncate">
      {state === 'logged_in' && (
        <>
          Logged in as {status?.email}
          {status?.orgName ? ` · ${status.orgName}` : ''}
        </>
      )}
      {state === 'logged_out' && 'Logged out'}
      {state === 'unknown' && 'Checking…'}
      {state === 'logging_in' && (
        <>
          Waiting for login…{' '}
          {status?.loginUrl && <ExternalLink href={status.loginUrl}>Open login page</ExternalLink>}
        </>
      )}
      {status?.message && <span className="text-warning ms-2">{status.message}</span>}
    </small>
  );
}

export function AccountRow({
  account,
  status,
  disabled,
  onRename,
  onRemove,
  onLogin,
  onCancelLogin,
  onLogout,
}: AccountRowProps) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState('');
  const state = status?.state ?? 'unknown';

  function startEdit(): void {
    setDraft(account.name ?? '');
    setEditing(true);
  }

  function save(): void {
    const name = draft.trim();
    if (name === '') return;
    if (name !== account.name) onRename(account.id, name);
    setEditing(false);
  }

  return (
    <ListGroup.Item className="d-flex align-items-center justify-content-between gap-3">
      <div className="d-flex flex-column overflow-hidden flex-grow-1">
        {editing ? (
          <Form.Control
            type="text"
            size="sm"
            autoFocus
            value={draft}
            maxLength={ACCOUNT_NAME_MAX}
            aria-label="Account name"
            onChange={(event) => setDraft(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === 'Enter') {
                event.preventDefault();
                save();
              } else if (event.key === 'Escape') {
                event.stopPropagation();
                setEditing(false);
              }
            }}
          />
        ) : (
          <span className="text-truncate">
            {account.name ?? 'Unnamed'}{' '}
            {account.isDefault && (
              <Badge bg="secondary" className="ms-1">
                Default
              </Badge>
            )}
          </span>
        )}
        <small className="text-body-secondary text-truncate">~/{account.folder}</small>
        <StatusLine status={status} />
      </div>
      <div className="d-flex gap-2">
        {editing ? (
          <>
            <Button
              variant="primary"
              size="sm"
              disabled={disabled || draft.trim() === ''}
              onClick={save}
            >
              Save
            </Button>
            <Button variant="outline-secondary" size="sm" onClick={() => setEditing(false)}>
              Cancel
            </Button>
          </>
        ) : (
          <Button variant="outline-secondary" size="sm" disabled={disabled} onClick={startEdit}>
            Rename
          </Button>
        )}
        {!editing && state === 'logging_in' && (
          <Button variant="outline-secondary" size="sm" onClick={() => onCancelLogin(account.id)}>
            Cancel
          </Button>
        )}
        {!editing && state === 'logged_in' && (
          <Button variant="outline-secondary" size="sm" onClick={() => onLogout(account)}>
            Log out
          </Button>
        )}
        {!editing && (state === 'logged_out' || state === 'unknown') && (
          <Button variant="outline-primary" size="sm" onClick={() => onLogin(account.id)}>
            Log in
          </Button>
        )}
        {!account.isDefault && !editing && (
          <Button
            variant="outline-danger"
            size="sm"
            disabled={disabled || state === 'logging_in'}
            onClick={() => onRemove(account)}
          >
            Remove
          </Button>
        )}
      </div>
    </ListGroup.Item>
  );
}
