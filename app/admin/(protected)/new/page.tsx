import { requireSuperAdmin } from "@/lib/auth";
import { NewModelForm } from "./NewModelForm";

export default async function NewModelPage() {
  await requireSuperAdmin();
  return (
    <div className="max-w-lg">
      <h1 className="text-xl font-light text-white mb-8">New model</h1>
      <NewModelForm />
    </div>
  );
}
