interface HeaderProps {
  label: string;
}

export function Header({ label }: HeaderProps) {
  return <h1 className="work-title text-center">{label}</h1>;
}
