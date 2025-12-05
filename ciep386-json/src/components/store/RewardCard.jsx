import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Award, ShoppingCart } from "lucide-react";

export default function RewardCard({ reward, userBalance, onPurchase }) {
  const canPurchase = userBalance >= reward.cost;
  const isAlmost = !canPurchase && userBalance >= reward.cost * 0.6;

  return (
    <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 bg-white overflow-hidden group">
      <CardContent className="p-6">
        <div className="flex items-start gap-4 mb-4">
          <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-md">
            <Award className="w-7 h-7 text-white" />
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-bold text-lg text-gray-900 mb-1">
              {reward.name}
            </h3>
            <p className="text-sm text-gray-600 mb-2">
              {reward.description}
            </p>
            <div className="flex items-center gap-2 text-sm">
              <span className="text-xs uppercase tracking-wide font-semibold text-gray-500">
                Categoria:
              </span>
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-yellow-50 text-yellow-800 border border-yellow-100">
                {reward.category}
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-end justify-between gap-4 mt-4">
          <div>
            <p className="text-xs text-gray-500 mb-1">Custo</p>
            <div className="flex items-center gap-2">
              <span className="text-2xl">🪙</span>
              <p className="text-3xl font-bold text-[#F5B800]">
                {reward.cost}
              </p>
            </div>
            {typeof reward.stock === "number" && (
              <p className="text-xs text-gray-500 mt-1">
                Restam{" "}
                <span className="font-semibold">
                  {reward.stock}
                </span>{" "}
                unidades
              </p>
            )}
          </div>

          <Button
            onClick={onPurchase}
            disabled={!canPurchase}
            className={`rounded-xl py-6 px-6 font-semibold flex items-center gap-2 ${
              canPurchase
                ? "bg-gradient-to-r from-[#F5B800] to-[#FFD54F] hover:from-[#F5B800] hover:to-[#FFC107] text-yellow-900"
                : "bg-gray-100 text-gray-400 cursor-not-allowed"
            }`}
          >
            <ShoppingCart className="w-5 h-5" />
            {canPurchase ? "Trocar Agora" : "Faltam Moedas"}
          </Button>
        </div>

        {!canPurchase && isAlmost && (
          <p className="text-xs text-orange-500 mt-2">
            Você está quase lá! Continue acumulando moedas.
          </p>
        )}
      </CardContent>
    </Card>
  );
}
