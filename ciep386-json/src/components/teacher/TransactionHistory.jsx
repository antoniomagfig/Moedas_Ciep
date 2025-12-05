import React from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import { Award, Calendar } from "lucide-react";

const CATEGORY_COLORS = {
  participacao: "bg-blue-100 text-blue-800 border-blue-200",
  comportamento: "bg-green-100 text-green-800 border-green-200",
  desempenho: "bg-purple-100 text-purple-800 border-purple-200",
  trabalho: "bg-orange-100 text-orange-800 border-orange-200",
  ajuda_colegas: "bg-pink-100 text-pink-800 border-pink-200",
  criatividade: "bg-yellow-100 text-yellow-800 border-yellow-200",
  outro: "bg-gray-100 text-gray-800 border-gray-200",
};

const CATEGORY_LABELS = {
  participacao: "Participação",
  comportamento: "Comportamento",
  desempenho: "Desempenho",
  trabalho: "Trabalho",
  ajuda_colegas: "Ajuda aos Colegas",
  criatividade: "Criatividade",
  outro: "Outro",
};

export default function TransactionHistory({ transactions }) {
  return (
    <Card className="border-0 shadow-lg">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Award className="w-6 h-6 text-[#F5B800]" />
          Histórico de Transações
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {transactions.length === 0 ? (
            <p className="text-center text-gray-500 py-8">
              Nenhuma transação registrada ainda
            </p>
          ) : (
            transactions.map((transaction) => (
              <div
                key={transaction.id}
                className="border-2 border-gray-100 rounded-xl p-4 hover:border-blue-200 transition-all bg-white"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-xl flex items-center justify-center shadow-md">
                      <span className="text-white font-bold text-lg">
                        🪙
                      </span>
                    </div>
                    <div>
                      <p className="font-bold text-gray-900">
                        {transaction.student_name}
                      </p>
                      <p className="text-sm text-gray-500">
                        por {transaction.teacher_name}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold text-[#F5B800]">
                      +{transaction.amount}
                    </p>
                  </div>
                </div>

                <p className="text-gray-700 mb-3">
                  {transaction.reason}
                </p>

                <div className="flex items-center gap-2 flex-wrap">
                  <Badge
                    className={`${CATEGORY_COLORS[transaction.category]} border`}
                  >
                    {CATEGORY_LABELS[transaction.category]}
                  </Badge>
                  <span className="text-xs text-gray-500 flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    {format(
                      new Date(transaction.created_date),
                      "dd/MM/yyyy 'às' HH:mm",
                      {
                        locale: ptBR,
                      }
                    )}
                  </span>
                </div>
              </div>
            ))
          )}
        </div>
      </CardContent>
    </Card>
  );
}
