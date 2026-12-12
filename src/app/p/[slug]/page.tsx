import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChargeVaultClient } from "@/components/vault/ChargeVaultClient";
import { getChargeBySlug, isDatabaseConfigured } from "@/lib/db";
import { timingSafeEqualStrings } from "@/lib/security";
import { toPublicChargeView } from "@/lib/vault-types";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  if (!isDatabaseConfigured()) {
    return { title: "Entrega Protegida CoDi" };
  }
  const charge = await getChargeBySlug(slug).catch(() => null);
  return {
    title: charge ? `${charge.title} — Pago CoDi` : "Entrega Protegida CoDi",
    robots: { index: false, follow: false },
  };
}

export default async function ChargePage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ key?: string }>;
}) {
  const { slug } = await params;
  const { key } = await searchParams;

  if (!isDatabaseConfigured()) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 text-center">
        <div className="rounded-lg border border-[#CBD5E1] bg-white p-8">
          <h1 className="text-xl font-bold text-[#0D1117]">
            Base de datos pendiente de conexión
          </h1>
          <p className="mt-2 text-sm text-[#475569]">
            Configura <code className="font-mono">DATABASE_URL</code> en Vercel o{" "}
            <code className="font-mono">.env.local</code> y ejecuta{" "}
            <code className="font-mono">npm run db:init</code> para activar las entregas CoDi.
          </p>
          <Link
            href="/"
            className="mt-5 inline-flex rounded-md bg-[#0D1117] px-4 py-2 text-sm font-semibold text-white"
          >
            Volver al inicio
          </Link>
        </div>
      </div>
    );
  }

  const charge = await getChargeBySlug(slug);
  if (!charge) {
    notFound();
  }

  const publicCharge = toPublicChargeView(charge);
  const isManageView = Boolean(key && timingSafeEqualStrings(key, charge.manage_token));

  return <ChargeVaultClient initialCharge={publicCharge} isManageView={isManageView} />;
}
