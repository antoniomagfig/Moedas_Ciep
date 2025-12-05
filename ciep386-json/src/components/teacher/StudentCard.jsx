import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus, TrendingUp } from "lucide-react";

export default function StudentCard({ student, onGiveCoins }) {
  return (
    <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 bg-white overflow-hidden group">
      <CardContent className="p-6">
        <div className="flex items-start gap-4 mb-4">
          <div className="w-14 h-14 bg-gradient-to-br from-blue-400 to-blue-600 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-md">
            <span className="text-white font-bold text-xl">
              {student.full_name?.charAt(0) || "A"}
            </span>
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-bold text-lg text-gray-900 truncate">
              {student.full_name}
            </h3>
            <p className="text-sm text-gray-500">{student.student_class}</p>
          </div>
        </div>

        <div className="bg-gradient-to-r from-yellow-50 to-yellow-100 rounded-xl p-4 mb-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-gray-600 mb-1">Saldo Atual</p>
              <div className="flex items-center gap-2">
                <span className="text-2xl">🪙</span>
                <p className="text-2xl font-bold text-[#F5B800]">
                  {student.coin_balance || 0}
                </p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-xs text-gray-600 mb-1">Total Ganho</p>
              <div className="flex items-center gap-1">
                <TrendingUp className="w-4 h-4 text-green-600" />
                <p className="text-lg font-semibold text-gray-700">
                  {student.total_coins_earned || 0}
                </p>
              </div>
            </div>
          </div>
        </div>

        <Button
          onClick={onGiveCoins}
          className="w-full bg-gradient-to-r from-[#004AAD] to-[#0066DD] hover:from-[#003580] hover:to-[#0055BB] text-white rounded-xl py-6 font-semibold shadow-md group-hover:shadow-lg transition-all duration-200"
        >
          <Plus className="w-5 h-5 mr-2" />
          Dar Moedas
        </Button>
      </CardContent>
    </Card>
  );
}
