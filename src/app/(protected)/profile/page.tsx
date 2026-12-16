import UserData from "~/components/profile/user-data";

export default function AccountPage() {
  return (
    <section className="shell max-w-5xl py-12">
      <h1 className="title mb-10">My account</h1>
      <UserData />
    </section>
  );
}
