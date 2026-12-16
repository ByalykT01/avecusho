import { Button } from "../ui/button";

interface RemoveButtonProps {
  onClick: () => void;
}

export function RemoveButton({ onClick }: RemoveButtonProps) {
  return (
    <Button
      className="w-full bg-transparent underline underline-offset-4"
      variant="secondary"
      onClick={onClick}
    >
      <p>Remove</p>
    </Button>
  );
}
