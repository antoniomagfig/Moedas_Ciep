import React from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import { Badge } from "@/components/ui/badge";
import { ShoppingBag, Calendar, CheckCircle2, Clock } from "lucide-react";

export default function MyPurchases({ purchases }) {
  return (
    <Card className="border-0 shadow-lg">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <ShoppingBag className="w-6 h-6 text-[#F5B800]" />
          Minhas Compras
        </CardTitle>
      </CardHeader>
      <CardContent>
        {purchases.length === 0 ? (
          <p className="text-gray-500 text-center py-8">
            Você ainda não trocou suas moedas por recompensas.
          </p>
        ) : (
          <div className="space-y-4">
            {purchases.map((purchase) => (
              <div
                key={purchase.id}
                className="border-2 border-gray-100 rounded-xl p-4 hover:border-yellow-200 transition-all bg-white"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-gradient-to-br from-[#F5B800] to-[#FFD54F] rounded-xl flex items-center justify-center shadow-md">
                      <ShoppingBag className="w-7 h-7 text-white" />
                    </div>
                    <div>
                      <p className="font-bold text-gray-900">
                        {purchase.reward_name}
                      </p>
                      <p className="text-sm text-gray-500 flex items-center gap-1">
                        <Calendar className="w-3 h-3 text-gray-400" />
                        {format(
                          new Date(purchase.created_date),
                          "dd/MM/yyyy 'às' HH:mm",
                          {
                            locale: ptBR,
                          }
                        )}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-gray-500">Custo</p>
                    <p className="text-2xl font-bold text-[#F5B800]">
                      {purchase.cost} 🪙
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <Badge
                    className={`border ${
                      purchase.status === "concluida"
                        ? "bg-green-50 text-green-700 border-green-200"
                        : "bg-yellow-50 text-yellow-700 border-yellow-200"
                    }`}
                  >
                    {purchase.status === "concluida" ? (
                      <CheckCircle2 className="w-3 h-3 mr-1" />
                    ) : (
                      <Clock className="w-3 h-3 mr-1" />
                    )}
                    {purchase.status === "concluida"
                      ? "Concluída"
                      : "Pendente"}
                  </Badge>
                  <p className="text-xs text-gray-500">
                    Mostre este registro para o professor responsável.
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
