import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Trophy, Activity, Sparkles } from "lucide-react";

export default function QuickStats({
  totalEarned,
  rank,
  transactionsCount,
}) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      <Card className="border-0 shadow-lg bg-gradient-to-br from-[#F5B800] to-[#FFD54F]">
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-yellow-900 mb-1">
                Total de Moedas
              </p>
              <p className="text-2xl font-bold text-white">
                {totalEarned}
              </p>
            </div>
            <Sparkles className="w-8 h-8 text-white" />
          </div>
        </CardContent>
      </Card>

      <Card className="border-0 shadow-lg bg-gradient-to-br from-purple-500 to-purple-600">
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-purple-100 mb-1">
                Seu Ranking
              </p>
              <p className="text-2xl font-bold text-white">
                {rank > 0 ? `#${rank}` : "-"}
              </p>
            </div>
            <Trophy className="w-8 h-8 text-yellow-300" />
          </div>
        </CardContent>
      </Card>

      <Card className="border-0 shadow-lg bg-gradient-to-br from-blue-500 to-blue-600">
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-blue-100 mb-1">
                Conquistas Recentes
              </p>
              <p className="text-2xl font-bold text-white">
                {transactionsCount}
              </p>
            </div>
            <Activity className="w-8 h-8 text-white" />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
