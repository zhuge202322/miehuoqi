import { redirect } from "next/navigation";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { AdminLoginForm } from "@/components/admin/admin-login-form";

export default async function AdminLoginPage({ searchParams }: { searchParams?: Promise<{ changed?: string }> }) {
  if (await isAdminAuthenticated()) redirect("/admin");
  const query = await searchParams;
  return <AdminLoginForm passwordChanged={query?.changed === "1"} />;
}
