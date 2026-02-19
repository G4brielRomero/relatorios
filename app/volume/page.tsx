"use client";

import Image from "next/image";
import { InfoCard } from "@/components/infoCard";
import { Layers, TrendingUp, Info } from "lucide-react";

export default function Volume() {
  return (
    <div className="min-h-screen bg-gray-50 p-6 md:p-8 font-sans 2xl:text-lg">
      <header>
        <Image
          src="/assets/logo-1.png"
          width={140}
          height={140}
          alt="logo da eldorado"
        />
        <div className="pt-8 text-[#064D00] font-bold text-4xl">
          Volume de Madeira por Fazenda
        </div>
        <div className="text-[#064D00] pt-2 italic text-md">
          Acompanhamento diário do transporte de madeira em relação à meta.
        </div>
      </header>
      <div className="flex gap-3 mt-8">
        <InfoCard
          title="Volume Total Realizado"
          value={1180}
          unit="m³"
          icon={<Layers size={24} />}
        />
        <InfoCard
          title="Meta Diária"
          value={1000}
          unit="m³"
          icon={<TrendingUp size={24} />}
        />
        <InfoCard
          title="Status"
          value="Meta Atingida"
          unit=""
          icon={<Info size={24} />}
        />
      </div>
    </div>
  );
}
