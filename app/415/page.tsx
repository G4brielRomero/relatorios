"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import {
  Map,
  Scale,
  Truck,
  Clock,
  Search,
  Weight,
  TreePine,
  Loader2,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";

import { formatNumber, formatWeight } from "@/utils/formatters";
import { ReportData, REPORT_MOCK_DATA } from "@/data/report-data";

import { InfoRow } from "@/components/inforow";
import { MetricCard } from "@/components/metricCard";

const fetchReportData = (): Promise<ReportData> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(REPORT_MOCK_DATA);
    }, 1500);
  });
};

//Componente Principal//
export default function Dashboard() {
  const [data, setData] = useState<ReportData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const result = await fetchReportData();
        setData(result);
      } catch (error) {
        console.error("Erro", error);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 gap-4">
        <Loader2 className="h-10 w-10 animate-spin text-green-600" />
        <p className="text-gray-500 animate-pulse">Carregando dados...</p>
      </div>
    );
  }

  if (!data) return <div>Erro ao carregar.</div>;

  const gross = data.scale.grossWeight || 1;
  const tarePercent = (data.scale.tareWeight / gross) * 100;
  const netPercent = (data.scale.netWeight / gross) * 100;

  const isActive = data.header.status === 1;

  return (
    <div className="min-h-screen bg-gray-50 p-6 md:p-10 font-sans 2xl:text-lg">
      {/* HEADER */}
      <header className="flex flex-col md:flex-row justify-between items-start mb-8 gap-6 md:items-end">
        <div>
          <h1 className="text-4xl font-extrabold text-[#064D00] flex items-center gap-3 2xl:text-5xl">
            Relatório 415
          </h1>
          <div className="flex items-center gap-3 mt-2">
            <span className="text-gray-500 text-lg 2xl:text-xl">
              ID Registro: #{data.header.registryId}
            </span>
            <Badge
              className={`px-3 ${isActive ? "bg-green-100 text-green-700 border-green-500" : "bg-red-100 text-red-700 border-red-500"}`}
            >
              {isActive ? "Ativo" : "Inativo"}
            </Badge>
          </div>
          <p className="text-gray-400 text-sm mt-1 2xl:text-base">
            Data: {data.header.date}
          </p>
        </div>

        <div className="flex gap-4">
          <div className="bg-white border rounded-lg p-3 px-6 shadow-sm text-center">
            <span className="block text-sm font-bold text-gray-800">
              Viagem_SAP
            </span>
            <span className="text-gray-500">{data.header.sapTripId}</span>
          </div>
          <div className="bg-white border rounded-lg p-3 px-6 shadow-sm text-center">
            <span className="block text-sm font-bold text-gray-800">
              Doc_Fiscal
            </span>
            <span className="text-gray-500">{data.header.fiscalDocId}</span>
          </div>
        </div>

        <div className="flex flex-col items-end gap-3 w-full md:w-auto">
          <div className="flex items-center gap-2 mb-1">
            <div className="text-right">
              <Image
                src="/assets/logo-1.png"
                width={140}
                height={140}
                alt="logo da eldorado"
              />
            </div>
          </div>
          <div className="relative w-full md:w-64 2xl:w-80">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-400" />
            <Input
              type="search"
              placeholder="ID Registro"
              className="pl-9 bg-white rounded-full border-gray-300"
            />
          </div>
        </div>
      </header>

      {/* GRID */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* COLUNA 1 */}
        <div className="flex flex-col gap-6 h-full">
          <Card className="shadow-md flex-1 flex flex-col">
            <CardHeader>
              <CardTitle className="text-[#064D00] flex items-center gap-2 text-lg border-b-2 py-2 px-6">
                <TreePine className="h-8 w-8 bg-[#298F20] text-white p-1 rounded-sm" />
                <span className="text-xl">Origem Florestal</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <InfoRow label="Fazenda:" value={data.origin.farm} />
              <InfoRow label="Talhão:" value={data.origin.field} />
              <InfoRow label="Quadra/Pilha:" value={data.origin.block} />
              <InfoRow label="Idade Florestal:" value={data.origin.forestAge} />
              <InfoRow label="ID Local:" value={data.origin.localId} />
            </CardContent>
          </Card>

          <Card className="shadow-md flex-1 flex flex-col">
            <CardHeader>
              <CardTitle className="text-[#064D00] flex items-center gap-2 text-lg border-b-2 py-2 px-6">
                <Map className="h-8 w-8 bg-[#298F20] text-white p-1 rounded-sm" />
                <span className="text-xl">Rastreabilidade</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <InfoRow
                label="Destino Final:"
                value={data.traceability.destination}
              />
              <InfoRow label="Rota:" value={data.traceability.route} />
              <InfoRow
                label="Tipo Viagem:"
                value={data.traceability.tripType}
              />
            </CardContent>
          </Card>
        </div>

        {/* COLUNA 2 */}
        <div className="flex flex-col gap-6 h-full">
          <Card className="shadow-md">
            <CardHeader>
              <CardTitle className="text-[#064D00] flex items-center gap-3 text-lg border-b-2 py-2 px-6">
                <Scale className="h-8 w-8 bg-[#298F20] text-white p-1 rounded-sm" />
                <span className="text-xl">Métricas de Peso e Volume</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-3">
                <MetricCard
                  title="Densidade"
                  value={formatNumber(data.metrics.density, 0)}
                  unit="Kg/m³"
                  highlight="purple"
                />
                <MetricCard
                  title="Volume Calculado"
                  value={formatNumber(data.metrics.calculatedVolume)}
                  unit="m³"
                  highlight="green"
                />
                <MetricCard
                  title="Densidade Industrial"
                  value={formatNumber(data.metrics.industrialDensity, 0)}
                  unit="kg/m³"
                />
                <MetricCard
                  title="Volume Scanner"
                  value={formatNumber(data.metrics.scannerVolume)}
                  unit="m³"
                />
                <MetricCard
                  title="RPV"
                  value={formatNumber(data.metrics.rpv)}
                  unit=""
                />
                <MetricCard
                  title="TPC"
                  value={formatNumber(data.metrics.tpc, 1)}
                  unit=""
                />
              </div>
            </CardContent>
            <Card className="shadow-md m-4">
              <CardHeader>
                <CardTitle className="text-[#064D00] flex items-center gap-2 text-lg px-6">
                  <Weight className="h-8 w-8 bg-[#298F20] text-white p-1 rounded-sm" />
                  <span className="text-xl ">Balança</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="mb-1">
                  <span className="text-gray-500 text-sm">Peso Bruto: </span>
                  <span className="font-bold text-gray-900">
                    {formatWeight(data.scale.grossWeight)} Kg
                  </span>
                </div>
                <div className="relative w-full h-6 bg-gray-100 rounded-full flex overflow-hidden mb-4">
                  <div
                    className="bg-[#6366f1] h-full flex items-center justify-center transition-all duration-1000 ease-out"
                    style={{ width: `${tarePercent}%` }}
                  >
                    {tarePercent > 15 && (
                      <span className="text-[10px] text-white font-bold">
                        {Math.round(tarePercent)}%
                      </span>
                    )}
                  </div>
                  <div
                    className="bg-[#5bc236] h-full flex items-center justify-center transition-all duration-1000 ease-out"
                    style={{ width: `${netPercent}%` }}
                  >
                    {netPercent > 15 && (
                      <span className="text-[10px] text-white font-bold">
                        {Math.round(netPercent)}%
                      </span>
                    )}
                  </div>
                </div>
                <div className="flex justify-between text-xs">
                  <div className="flex items-center gap-1">
                    <div className="w-3 h-3 rounded-full bg-indigo-500"></div>
                    <span className="text-gray-600">
                      Tara: <b>{formatWeight(data.scale.tareWeight)} Kg</b>
                    </span>
                  </div>
                  <div className="flex items-center gap-1">
                    <div className="w-3 h-3 rounded-full bg-[#5bc236]"></div>
                    <span className="text-gray-600">
                      Peso Líquido:{" "}
                      <b>{formatWeight(data.scale.netWeight)} Kg</b>
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </Card>
        </div>

        {/* COLUNA 3 */}
        <div className="flex flex-col gap-6 h-full">
          <Card className="shadow-md flex-1 flex flex-col">
            <CardHeader>
              <CardTitle className="text-[#064D00] flex items-center gap-2 text-lg border-b-2 py-2 px-6">
                <Truck className="h-8 w-8 bg-[#298F20] text-white p-1 rounded-sm" />
                <span className="text-xl">Veículo e Carga</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <InfoRow label="Placa Veículo:" value={data.vehicle.plate} />
              <InfoRow label="Id Veículo:" value={data.vehicle.id} />
              <InfoRow
                label="Configuração:"
                value={data.vehicle.configuration}
              />
              <InfoRow label="Produto:" value={data.vehicle.product} />
              <InfoRow label="Grua Carga:" value={data.vehicle.craneOperator} />
            </CardContent>
          </Card>

          <Card className="shadow-md flex-1 flex flex-col">
            <CardHeader>
              <CardTitle className="text-[#064D00] flex items-center gap-2 text-lg border-b-2 py-2 px-6">
                <Clock className="h-8 w-8 bg-[#298F20] text-white p-1 rounded-sm" />
                <span className="text-xl">Tempo Operação</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="flex-1 flex flex-col justify-center">
              <InfoRow label="Data Chegada:" value={data.time.arrivalDate} />
              <InfoRow label="Hora Pesagem:" value={data.time.weighingTime} />
              <InfoRow label="Permanência:" value={data.time.stayDuration} />
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
