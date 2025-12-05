import React from "react";
import { base44 } from "@/api/base44Client";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Store, Trophy } from "lucide-react";

import CoinBalance from "@/components/student/CoinBalance";
import RecentTransactions from "@/components/student/RecentTransactions";
import QuickStats from "@/components/student/QuickStats";

export default function StudentDashboard() {
  const { data: currentUser } = useQuery({
    queryKey: ["currentUser"],
    queryFn: () => base44.auth.me(),
  });

  const { data: transactions = [] } = useQuery({
    queryKey: ["myTransactions"],
    queryFn: async () => {
      const user = await base44.auth.me();
      return base44.entities.CoinTransaction.filter(
        { student_email: user.email },
        "-created_date",
        10
      );
    },
  });

  const { data: topStudents = [] } = useQuery({
    queryKey: ["topStudents"],
    queryFn: async () => {
      const students = await base44.entities.User.filter(
        { user_type: "aluno" },
        "-coin_balance",
        5
      );
      return students;
    },
  });

  const myRank =
    topStudents.findIndex((s) => s.email === currentUser?.email) + 1;

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-white to-blue-50 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-[#004AAD] mb-2">
            Olá, {currentUser?.full_name?.split(" ")[0] || "aluno"}! 👋
          </h1>
          <p className="text-gray-600">
            Continue conquistando e trocando suas moedas CIEP
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <div className="lg:col-span-2">
            <CoinBalance user={currentUser} />
          </div>
          <QuickStats
            totalEarned={currentUser?.total_coins_earned || 0}
            rank={myRank}
            transactionsCount={transactions.length}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <Link to={createPageUrl("Store")}>
            <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 bg-gradient-to-br from-[#F5B800] to-[#FFD54F] cursor-pointer h-full group">
              <CardContent className="p-8">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-2xl font-bold text-white mb-2">
                      Loja CIEP
                    </h3>
                    <p className="text-yellow-900">
                      Troque suas moedas por recompensas
                    </p>
                  </div>
                  <div className="w-16 h-16 bg-white/30 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Store className="w-8 h-8 text-white" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </Link>

          <Link to={createPageUrl("Ranking")}>
            <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 bg-gradient-to-br from-purple-500 to-purple-600 cursor-pointer h-full group">
              <CardContent className="p-8">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-2xl font-bold text-white mb-2">
                      Ranking
                    </h3>
                    <p className="text-purple-100">
                      Veja sua posição entre os alunos
                    </p>
                  </div>
                  <div className="w-16 h-16 bg-white/30 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Trophy className="w-8 h-8 text-white" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </Link>
        </div>

        <RecentTransactions transactions={transactions} />
      </div>
    </div>
  );
}
