import React from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import { History, Calendar } from "lucide-react";

export default function RecentTransactions({ transactions }) {
  return (
    <Card className="border-0 shadow-lg">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <History className="w-6 h-6 text-[#004AAD]" />
          Últimas Moedas Recebidas
        </CardTitle>
      </CardHeader>
      <CardContent>
        {transactions.length === 0 ? (
          <p className="text-gray-500 text-center py-6">
            Você ainda não recebeu moedas. Participe das atividades e
            acompanhe suas conquistas aqui!
          </p>
        ) : (
          <div className="space-y-4">
            {transactions.map((transaction) => (
              <div
                key={transaction.id}
                className="border-2 border-gray-100 rounded-xl p-4 hover:border-blue-200 transition-all bg-white"
              >
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <p className="text-sm text-gray-500">
                      Professor:{" "}
                      <span className="font-medium text-gray-800">
                        {transaction.teacher_name}
                      </span>
                    </p>
                    <p className="text-sm text-gray-500 flex items-center gap-1">
                      <Calendar className="w-3 h-3 text-gray-400" />
                      {format(
                        new Date(transaction.created_date),
                        "dd/MM/yyyy 'às' HH:mm",
                        {
                          locale: ptBR,
                        }
                      )}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">🪙</span>
                    <p className="text-2xl font-bold text-[#F5B800]">
                      +{transaction.amount}
                    </p>
                  </div>
                </div>
                <p className="text-sm text-gray-700 mt-2">
                  {transaction.reason}
                </p>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
