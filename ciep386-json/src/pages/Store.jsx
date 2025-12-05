import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Store as StoreIcon, ShoppingBag } from "lucide-react";

import RewardCard from "@/components/store/RewardCard";
import PurchaseModal from "@/components/store/PurchaseModal";
import MyPurchases from "@/components/store/MyPurchases";

export default function Store() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedReward, setSelectedReward] = useState(null);
  const [showPurchases, setShowPurchases] = useState(false);

  const { data: rewards = [] } = useQuery({
    queryKey: ["rewards"],
    queryFn: () => base44.entities.Reward.filter({ available: true }),
  });

  const { data: currentUser } = useQuery({
    queryKey: ["currentUser"],
    queryFn: () => base44.auth.me(),
  });

  const { data: myPurchases = [] } = useQuery({
    queryKey: ["myPurchases"],
    queryFn: async () => {
      const user = await base44.auth.me();
      return base44.entities.Purchase.filter(
        { student_email: user.email },
        "-created_date"
      );
    },
  });

  const filteredRewards =
    selectedCategory === "all"
      ? rewards
      : rewards.filter((r) => r.category === selectedCategory);

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-white to-orange-50 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div>
            <h1 className="text-4xl font-bold text-[#F5B800] mb-2 flex items-center gap-3">
              <StoreIcon className="w-10 h-10" />
              Loja CIEP
            </h1>
            <p className="text-gray-600">
              Troque suas moedas por recompensas incríveis
            </p>
          </div>

          <button
            onClick={() => setShowPurchases(!showPurchases)}
            className="flex items-center gap-2 px-6 py-3 bg-white border-2 border-gray-200 hover:border-[#F5B800] rounded-xl font-semibold text-gray-700 hover:text-[#F5B800] transition-all shadow-sm"
          >
            <ShoppingBag className="w-5 h-5" />
            {showPurchases ? "Ver Loja" : "Minhas Compras"}
          </button>
        </div>

        <Card className="border-0 shadow-lg mb-8 bg-gradient-to-r from-[#F5B800] to-[#FFD54F]">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-yellow-900 text-sm font-medium mb-1">
                  Seu Saldo
                </p>
                <div className="flex items-center gap-3">
                  <span className="text-4xl">🪙</span>
                  <p className="text-5xl font-bold text-white">
                    {currentUser?.coin_balance || 0}
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {showPurchases ? (
          <MyPurchases purchases={myPurchases} />
        ) : (
          <>
            <Tabs
              defaultValue="all"
              onValueChange={setSelectedCategory}
              className="mb-8"
            >
              <TabsList className="bg-white shadow-md border-2 border-gray-100">
                <TabsTrigger
                  value="all"
                  className="data-[state=active]:bg-[#F5B800] data-[state=active]:text-white"
                >
                  Todas
                </TabsTrigger>
                <TabsTrigger
                  value="educacao"
                  className="data-[state=active]:bg-blue-500 data-[state=active]:text-white"
                >
                  Educação
                </TabsTrigger>
                <TabsTrigger
                  value="refeicao"
                  className="data-[state=active]:bg-green-500 data-[state=active]:text-white"
                >
                  Refeição
                </TabsTrigger>
                <TabsTrigger
                  value="beneficios"
                  className="data-[state=active]:bg-purple-500 data-[state=active]:text-white"
                >
                  Benefícios
                </TabsTrigger>
                <TabsTrigger
                  value="reconhecimento"
                  className="data-[state=active]:bg-orange-500 data-[state=active]:text-white"
                >
                  Reconhecimento
                </TabsTrigger>
              </TabsList>
            </Tabs>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredRewards.length === 0 ? (
                <Card className="col-span-full">
                  <CardContent className="p-12 text-center">
                    <p className="text-gray-500">
                      Nenhuma recompensa disponível nesta categoria
                    </p>
                  </CardContent>
                </Card>
              ) : (
                filteredRewards.map((reward) => (
                  <RewardCard
                    key={reward.id}
                    reward={reward}
                    userBalance={currentUser?.coin_balance || 0}
                    onPurchase={() => setSelectedReward(reward)}
                  />
                ))
              )}
            </div>
          </>
        )}

        {selectedReward && (
          <PurchaseModal
            reward={selectedReward}
            user={currentUser}
            onClose={() => setSelectedReward(null)}
          />
        )}
      </div>
    </div>
  );
}
