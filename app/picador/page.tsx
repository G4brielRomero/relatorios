"use client";

import Image from "next/image";
import { InfoCard } from "@/components/infoCard";
import { PicadoresChart } from "@/components/picadoresChart";
import { Layers, TrendingUp } from "lucide-react";
import { PicadoresCards } from "@/components/picadoresCards";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function Relatorio() {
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
          Monitoramento dos Picadores
        </div>
        <div className="text-[#064D00] pt-2 italic text-md">
          Status atual de estoque de madeira nos picadores.
        </div>
      </header>

      <div className="mt-8 flex gap-8">
        <InfoCard
          title="Volume Total Disponível"
          value="1.180"
          unit="m³"
          icon={<Layers size={24} />}
        />

        <InfoCard
          title="Volume Triturado"
          value="1.000"
          unit="m³"
          icon={<TrendingUp size={24} />}
        />
      </div>
      <Tabs defaultValue="graphic" className="w-full">
        <TabsList className="w-full mt-8">
          <TabsTrigger value="graphic">Gráfico</TabsTrigger>
          <TabsTrigger value="analytics">Métricas</TabsTrigger>
        </TabsList>
        <TabsContent value="graphic">
          <div className="mt-8">
            <PicadoresChart />
          </div>
        </TabsContent>
        <TabsContent value="analytics">
          <div className="mt-8">
            <div className="grid grid-cols-4 gap-4">
              <PicadoresCards
                name="Picador A"
                description="Patio - B"
                progress={10}
                total={1000}
              />
              <PicadoresCards
                name="Picador B"
                description="Patio - C"
                progress={250}
                total={1000}
              />
              <PicadoresCards
                name="Picador C"
                description="Patio - D"
                progress={350}
                total={1000}
              />
              <PicadoresCards
                name="Picador D"
                description="Patio - E"
                progress={450}
                total={1000}
              />
              <PicadoresCards
                name="Picador E"
                description="Patio - B"
                progress={500}
                total={1000}
              />
              <PicadoresCards
                name="Picador F"
                description="Patio - C"
                progress={510}
                total={1000}
              />
              <PicadoresCards
                name="Picador G"
                description="Patio - D"
                progress={750}
                total={1000}
              />
              <PicadoresCards
                name="Picador H"
                description="Patio - E"
                progress={1000}
                total={1000}
              />
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
