import { useState } from 'react';
import Alert from 'react-bootstrap/Alert';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import Modal from 'react-bootstrap/Modal';
import { ACCOUNT_NAME_MAX } from '@claude-office/shared';
import { useAccountsStore } from '@/hooks/store/useAccountsStore';
import { wsClientService } from '@/services/ws-client.service';

export function AccountNamePrompt() {
  const loaded = useAccountsStore((state) => state.loaded);
  const defaultAccount = useAccountsStore((state) => state.accounts.find((a) => a.isDefault));
  const error = useAccountsStore((state) => state.error);
  const pending = useAccountsStore((state) => state.pending);
  const startPending = useAccountsStore((state) => state.startPending);
  const [name, setName] = useState('');

  const show = loaded && defaultAccount !== undefined && defaultAccount.name === null;

  function save(): void {
    if (defaultAccount === undefined || name.trim() === '' || pending) return;
    startPending();
    wsClientService.send({
      type: 'account_rename',
      accountId: defaultAccount.id,
      name: name.trim(),
    });
  }

  return (
    <Modal
      show={show}
      centered
      backdrop="static"
      keyboard={false}
      onEscapeKeyDown={(event) => event.stopPropagation()}
      aria-labelledby="account-name-title"
    >
      <Modal.Header>
        <Modal.Title as="h2" id="account-name-title" className="fs-5">
          Name your Claude account
        </Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <p>
          claude-office found your Claude login in ~/.claude. Give it a name, for example
          &quot;Personal&quot; or &quot;Work&quot;. You can add more accounts later.
        </p>
        {error !== null && <Alert variant="danger">{error}</Alert>}
        <Form
          onSubmit={(event) => {
            event.preventDefault();
            save();
          }}
        >
          <Form.Control
            type="text"
            autoFocus
            value={name}
            maxLength={ACCOUNT_NAME_MAX}
            aria-label="Account name"
            onChange={(event) => setName(event.target.value)}
          />
        </Form>
      </Modal.Body>
      <Modal.Footer>
        <Button variant="primary" disabled={name.trim() === '' || pending} onClick={save}>
          Save
        </Button>
      </Modal.Footer>
    </Modal>
  );
}
