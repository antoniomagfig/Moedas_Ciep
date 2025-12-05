import React from "react";
import { Card, CardContent } from "@/components/ui/card";

export default function CoinBalance({ user }) {
  return (
    <Card className="border-0 shadow-lg bg-gradient-to-br from-[#004AAD] to-[#0066DD]">
      <CardContent className="p-6 md:p-8">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <p className="text-blue-100 text-sm font-medium mb-2">
              Saldo Atual de Moedas
            </p>
            <div className="flex items-center gap-4 mb-2">
              <span className="text-5xl md:text-6xl">🪙</span>
              <p className="text-5xl md:text-6xl font-bold text-white">
                {user?.coin_balance || 0}
              </p>
            </div>
            <p className="text-blue-100 text-sm">
              Continue acumulando moedas participando das atividades,
              ajudando colegas e se dedicando às aulas.
            </p>
          </div>
          <div className="bg-white/15 rounded-2xl p-4 md:p-5 border border-white/20 w-full md:w-auto">
            <p className="text-xs text-blue-100 mb-1">
              Total de Moedas Conquistadas
            </p>
            <p className="text-3xl font-bold text-white mb-2">
              {user?.total_coins_earned || 0}
            </p>
            <p className="text-xs text-blue-50">
              {user?.total_coins_earned
                ? "Parabéns pelo seu esforço!"
                : "Você ainda não recebeu moedas. Comece hoje!"}
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
