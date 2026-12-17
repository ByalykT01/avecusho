import { RegistrationForm } from "~/components/auth/registration-form";

export default async function RegisterPage({
  searchParams,
}: {
  searchParams: Promise<{ artwork?: string }>;
}) {
  const { artwork } = await searchParams;
  return (
    <div className="flex w-full flex-col items-center justify-center">
      <RegistrationForm artwork={artwork} />
    </div>
  );
}
