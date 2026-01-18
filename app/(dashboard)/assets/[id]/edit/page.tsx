import { notFound } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { AssetForm } from "@/components/assets/asset-form";
import { assets } from "@/lib/mock-data";

export default async function EditAssetPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const asset = assets.find((a) => a.id === id);

  if (!asset) {
    notFound();
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" asChild>
          <Link href={`/assets/${id}`}>
            <ArrowLeft className="h-4 w-4" />
          </Link>
        </Button>
        <div>
          <h1 className="text-2xl font-bold tracking-tight">자산 수정</h1>
          <p className="text-muted-foreground">{asset.name}</p>
        </div>
      </div>

      <AssetForm asset={asset} />
    </div>
  );
}
