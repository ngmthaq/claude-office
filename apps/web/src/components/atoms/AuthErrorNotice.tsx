import Alert from 'react-bootstrap/Alert';
import Button from 'react-bootstrap/Button';

type AuthErrorNoticeProps = {
  message: string;
  accountName?: string | null;
  onLogin?: () => void;
};

export function AuthErrorNotice({ message, accountName, onLogin }: AuthErrorNoticeProps) {
  return (
    <Alert variant="danger" className="notice notice--auth" role="alert">
      <Alert.Heading as="h6">
        <i className="bi bi-exclamation-triangle me-1" aria-hidden="true" />
        {accountName ? `Not logged in: ${accountName}` : 'Not logged in'}
      </Alert.Heading>
      <p>{message}</p>
      <p className="mb-0">Log in, then send your message again.</p>
      {onLogin && (
        <Button variant="outline-danger" size="sm" className="mt-2" onClick={onLogin}>
          Log in
        </Button>
      )}
    </Alert>
  );
}
