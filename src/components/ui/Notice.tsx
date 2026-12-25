import { Button } from "./Button";

export function Notice({ message, onRetry }: { message: string; onRetry?: () => void }) {
  return (
    <div role="alert" className="panel mx-auto max-w-lg border-coral/50 p-6">
      <p>{message}</p>
      {onRetry && <Button look="quiet" className="mt-4" onClick={onRetry}>Try again</Button>}
    </div>
  );
}
