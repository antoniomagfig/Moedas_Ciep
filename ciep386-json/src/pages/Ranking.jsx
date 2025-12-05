import React from "react";
import { base44 } from "@/api/base44Client";
import { useQuery } from "@tanstack/react-query";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Trophy, Medal, Award, TrendingUp } from "lucide-react";

export default function Ranking() {
  const { data: students = [] } = useQuery({
    queryKey: ["ranking"],
    queryFn: () =>
      base44.entities.User.filter(
        { user_type: "aluno" },
        "-coin_balance",
        50
      ),
  });

  const { data: currentUser } = useQuery({
    queryKey: ["currentUser"],
    queryFn: () => base44.auth.me(),
  });

  const myRank =
    students.findIndex((s) => s.email === currentUser?.email) + 1;
  const topThree = students.slice(0, 3);
  const restOfRanking = students.slice(3);

  const getRankIcon = (index) => {
    if (index === 0)
      return <Trophy className="w-8 h-8 text-yellow-500" />;
    if (index === 1)
      return <Medal className="w-8 h-8 text-gray-400" />;
    if (index === 2)
      return <Medal className="w-8 h-8 text-orange-600" />;
    return <Award className="w-6 h-6 text-gray-400" />;
  };

  const getRankBg = (index) => {
    if (index === 0) return "from-yellow-400 to-yellow-600";
    if (index === 1) return "from-gray-300 to-gray-500";
    if (index === 2) return "from-orange-400 to-orange-600";
    return "from-gray-100 to-gray-200";
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50 p-4 md:p-8">
      <div className="max-w-5xl mx-auto">
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold text-purple-600 mb-2 flex items-center justify-center gap-3">
            <Trophy className="w-10 h-10" />
            Ranking CIEP 386
          </h1>
          <p className="text-gray-600">
            Os alunos mais engajados da escola
          </p>
        </div>

        {currentUser?.user_type === "aluno" && myRank > 0 && (
          <Card className="border-0 shadow-lg mb-8 bg-gradient-to-r from-purple-500 to-purple-600">
            <CardContent className="p-6">
              <div className="flex items-center justify-between text-white">
                <div>
                  <p className="text-purple-100 text-sm mb-1">
                    Sua Posição no Ranking
                  </p>
                  <p className="text-5xl font-bold">#{myRank}</p>
                </div>
                <div className="text-right">
                  <p className="text-purple-100 text-sm mb-1">
                    Suas Moedas
                  </p>
                  <div className="flex items-center gap-2">
                    <span className="text-3xl">🪙</span>
                    <p className="text-4xl font-bold">
                      {currentUser?.coin_balance || 0}
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {topThree.map((student, index) => (
            <Card
              key={student.id}
              className={`border-0 shadow-xl ${
                index === 0
                  ? "md:order-2 md:scale-110 md:-mt-4"
                  : index === 1
                  ? "md:order-1"
                  : "md:order-3"
              }`}
            >
              <CardContent className="p-6">
                <div
                  className={`w-full h-32 bg-gradient-to-br ${getRankBg(
                    index
                  )} rounded-2xl flex items-center justify-center mb-4 shadow-lg`}
                >
                  {getRankIcon(index)}
                </div>

                <div className="text-center">
                  <div
                    className={`w-16 h-16 mx-auto mb-3 bg-gradient-to-br ${getRankBg(
                      index
                    )} rounded-full flex items-center justify-center shadow-md`}
                  >
                    <span className="text-white font-bold text-2xl">
                      {student.full_name?.charAt(0)}
                    </span>
                  </div>

                  <h3 className="font-bold text-lg text-gray-900 mb-1">
                    {student.full_name}
                  </h3>
                  <p className="text-sm text-gray-500 mb-3">
                    {student.student_class}
                  </p>

                  <div className="bg-yellow-50 rounded-xl p-3 border-2 border-yellow-100">
                    <div className="flex items-center justify-center gap-2">
                      <span className="text-3xl">🪙</span>
                      <p className="text-3xl font-bold text-[#F5B800]">
                        {student.coin_balance || 0}
                      </p>
                    </div>
                    <p className="text-xs text-gray-500 mt-1">
                      Total: {student.total_coins_earned || 0}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {restOfRanking.length > 0 && (
          <Card className="border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="w-6 h-6 text-purple-600" />
                Demais Posições
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {restOfRanking.map((student, index) => {
                  const actualRank = index + 4;
                  const isCurrentUser =
                    student.email === currentUser?.email;

                  return (
                    <div
                      key={student.id}
                      className={`flex items-center justify-between p-4 rounded-xl border-2 transition-all ${
                        isCurrentUser
                          ? "border-purple-400 bg-purple-50"
                          : "border-gray-100 hover:border-gray-200"
                      }`}
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center">
                          <span className="text-xl font-bold text-gray-600">
                            #{actualRank}
                          </span>
                        </div>
                        <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-blue-600 rounded-xl flex items-center justify-center">
                          <span className="text-white font-bold text-lg">
                            {student.full_name?.charAt(0)}
                          </span>
                        </div>
                        <div>
                          <p className="font-bold text-gray-900">
                            {student.full_name}
                          </p>
                          <p className="text-sm text-gray-500">
                            {student.student_class}
                          </p>
                        </div>
                      </div>

                      <div className="text-right">
                        <div className="flex items-center gap-2">
                          <span className="text-2xl">🪙</span>
                          <p className="text-2xl font-bold text-[#F5B800]">
                            {student.coin_balance || 0}
                          </p>
                        </div>
                        <p className="text-xs text-gray-500">
                          Total: {student.total_coins_earned || 0}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
