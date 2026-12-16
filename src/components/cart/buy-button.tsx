import { Button } from "../ui/button";

interface BuyButtonProps {
  onClick: () => void;
}

export function BuyButton({ onClick }: BuyButtonProps) {
  return (
    <Button className="w-full px-8 py-5" onClick={onClick}>
      <p>Buy</p>
    </Button>
  );
}
