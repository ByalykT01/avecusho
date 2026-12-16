import { RegistrationForm } from "~/components/auth/registration-form";

export default function RegisterPage({
  searchParams,
}: {
  searchParams: { artwork?: string };
}) {
  return (
    <div className="flex w-full flex-col items-center justify-center">
      <RegistrationForm artwork={searchParams.artwork} />
    </div>
  );
}
