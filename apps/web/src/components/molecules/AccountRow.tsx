import { useState } from 'react';
import Badge from 'react-bootstrap/Badge';
import Form from 'react-bootstrap/Form';
import ListGroup from 'react-bootstrap/ListGroup';
import { ExternalLink } from '@/components/atoms/ExternalLink';
import { IconButton } from '@/components/atoms/IconButton';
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
            <IconButton
              icon="check-lg"
              label="Save"
              variant="primary"
              disabled={disabled || draft.trim() === ''}
              onClick={save}
            />
            <IconButton icon="x-lg" label="Cancel" onClick={() => setEditing(false)} />
          </>
        ) : (
          <IconButton icon="pencil" label="Rename" disabled={disabled} onClick={startEdit} />
        )}
        {!editing && state === 'logging_in' && (
          <IconButton icon="x-lg" label="Cancel login" onClick={() => onCancelLogin(account.id)} />
        )}
        {!editing && state === 'logged_in' && (
          <IconButton icon="box-arrow-right" label="Log out" onClick={() => onLogout(account)} />
        )}
        {!editing && (state === 'logged_out' || state === 'unknown') && (
          <IconButton
            icon="box-arrow-in-right"
            label="Log in"
            variant="outline-primary"
            onClick={() => onLogin(account.id)}
          />
        )}
        {!account.isDefault && !editing && (
          <IconButton
            icon="trash"
            label="Remove"
            variant="outline-danger"
            disabled={disabled || state === 'logging_in'}
            onClick={() => onRemove(account)}
          />
        )}
      </div>
    </ListGroup.Item>
  );
}
