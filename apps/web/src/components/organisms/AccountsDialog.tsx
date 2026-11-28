import { useCallback, useState } from 'react';
import Alert from 'react-bootstrap/Alert';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import ListGroup from 'react-bootstrap/ListGroup';
import Modal from 'react-bootstrap/Modal';
import { ACCOUNT_NAME_MAX, suggestAccountFolder, type Account } from '@claude-office/shared';
import { AccountRow } from '@/components/molecules/AccountRow';
import { CloseConfirmDialog } from '@/components/molecules/CloseConfirmDialog';
import { useAccountsStore } from '@/hooks/store/useAccountsStore';
import { wsClientService } from '@/services/ws-client.service';

export function AccountsDialog() {
  const open = useAccountsStore((state) => state.open);
  const accounts = useAccountsStore((state) => state.accounts);
  const statuses = useAccountsStore((state) => state.statuses);
  const loaded = useAccountsStore((state) => state.loaded);
  const error = useAccountsStore((state) => state.error);
  const pending = useAccountsStore((state) => state.pending);
  const close = useAccountsStore((state) => state.close);
  const clearError = useAccountsStore((state) => state.clearError);
  const startPending = useAccountsStore((state) => state.startPending);

  const [name, setName] = useState('');
  const [folder, setFolder] = useState('');
  const [folderEdited, setFolderEdited] = useState(false);
  const [adding, setAdding] = useState(false);
  const [removing, setRemoving] = useState<Account | null>(null);
  const [loggingOut, setLoggingOut] = useState<Account | null>(null);
  const noop = useCallback(() => {}, []);

  const [seenAccounts, setSeenAccounts] = useState(accounts);
  if (seenAccounts !== accounts) {
    setSeenAccounts(accounts);
    if (adding) {
      setAdding(false);
      setName('');
      setFolder('');
      setFolderEdited(false);
    }
  }

  const [seenError, setSeenError] = useState(error);
  if (seenError !== error) {
    setSeenError(error);
    if (error !== null) setAdding(false);
  }

  function changeName(value: string): void {
    setName(value);
    if (!folderEdited) setFolder(suggestAccountFolder(value));
    clearError();
  }

  function changeFolder(value: string): void {
    setFolder(value);
    setFolderEdited(true);
    clearError();
  }

  function add(): void {
    startPending();
    setAdding(true);
    wsClientService.send({ type: 'account_add', name: name.trim(), folder: folder.trim() });
  }

  function rename(accountId: string, value: string): void {
    startPending();
    wsClientService.send({ type: 'account_rename', accountId, name: value });
  }

  function confirmRemove(): void {
    if (removing === null) return;
    startPending();
    wsClientService.send({ type: 'account_remove', accountId: removing.id });
    setRemoving(null);
  }

  function login(accountId: string): void {
    wsClientService.send({ type: 'account_login', accountId });
  }

  function cancelLogin(accountId: string): void {
    wsClientService.send({ type: 'account_login_cancel', accountId });
  }

  function confirmLogout(): void {
    if (loggingOut === null) return;
    wsClientService.send({ type: 'account_logout', accountId: loggingOut.id });
    setLoggingOut(null);
  }

  return (
    <>
      <Modal
        show={open}
        onHide={close}
        onEscapeKeyDown={(event) => event.stopPropagation()}
        size="lg"
        scrollable
        aria-labelledby="accounts-title"
      >
        <Modal.Header closeButton>
          <Modal.Title id="accounts-title">Accounts</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {error !== null && <Alert variant="danger">{error}</Alert>}
          {!loaded && <p className="text-body-secondary">Loading…</p>}
          <ListGroup className="mb-4">
            {accounts.map((account) => (
              <AccountRow
                key={account.id}
                account={account}
                status={statuses[account.id]}
                disabled={pending}
                onRename={rename}
                onRemove={setRemoving}
                onLogin={login}
                onCancelLogin={cancelLogin}
                onLogout={setLoggingOut}
              />
            ))}
          </ListGroup>
          <h3 className="fs-6">Add account</h3>
          <Form
            onSubmit={(event) => {
              event.preventDefault();
              if (name.trim() !== '' && !pending) add();
            }}
          >
            <Form.Group className="mb-2" controlId="account-add-name">
              <Form.Label>Name</Form.Label>
              <Form.Control
                type="text"
                value={name}
                maxLength={ACCOUNT_NAME_MAX}
                onChange={(event) => changeName(event.target.value)}
              />
            </Form.Group>
            <Form.Group className="mb-3" controlId="account-add-folder">
              <Form.Label>Folder</Form.Label>
              <Form.Control
                type="text"
                value={folder}
                onChange={(event) => changeFolder(event.target.value)}
              />
              <Form.Text muted>
                A folder in your home folder. It is created if it does not exist.
              </Form.Text>
            </Form.Group>
            <Button type="submit" variant="primary" disabled={name.trim() === '' || pending}>
              Add
            </Button>
          </Form>
        </Modal.Body>
      </Modal>
      {removing !== null && (
        <CloseConfirmDialog
          title="Remove account?"
          message={`Remove "${removing.name ?? 'Unnamed'}" from claude-office? Its folder is not deleted.`}
          confirmLabel="Remove"
          onConfirm={confirmRemove}
          onCancel={() => setRemoving(null)}
          onOpenChange={noop}
        />
      )}
      {loggingOut !== null && (
        <CloseConfirmDialog
          title="Log out?"
          message={`Log out of "${loggingOut.name ?? 'Unnamed'}"? You will need to log in again to use it.${loggingOut.isDefault ? ' This also logs out the claude command in your terminal.' : ''}`}
          confirmLabel="Log out"
          onConfirm={confirmLogout}
          onCancel={() => setLoggingOut(null)}
          onOpenChange={noop}
        />
      )}
    </>
  );
}
