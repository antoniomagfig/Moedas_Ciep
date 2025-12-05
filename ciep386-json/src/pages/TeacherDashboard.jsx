import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Search,
  TrendingUp,
  Users,
  Award,
  History,
  AlertCircle,
  UsersRound,
} from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

import StudentCard from "@/components/teacher/StudentCard";
import GiveCoinModal from "@/components/teacher/GiveCoinModal";
import GiveCoinsToClassModal from "@/components/teacher/GiveCoinsToClassModal";
import TransactionHistory from "@/components/teacher/TransactionHistory";

export default function TeacherDashboard() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [selectedClassForReward, setSelectedClassForReward] = useState(null);
  const [showHistory, setShowHistory] = useState(false);
  const [selectedClassFilter, setSelectedClassFilter] = useState("all");

  const { data: currentTeacher } = useQuery({
    queryKey: ["currentTeacher"],
    queryFn: () => base44.auth.me(),
  });

  const { data: allStudents = [], isLoading, error } = useQuery({
    queryKey: ["students"],
    queryFn: async () => {
      try {
        const users = await base44.entities.User.list();
        const students = users.filter((user) => user.user_type === "aluno");
        return students;
      } catch (err) {
        console.error("Erro ao buscar alunos:", err);
        return [];
      }
    },
  });

  const { data: transactions = [] } = useQuery({
    queryKey: ["transactions"],
    queryFn: () => base44.entities.CoinTransaction.list("-created_date", 50),
  });

  const myStudents = allStudents.filter((student) =>
    currentTeacher?.teaching_classes?.includes(student.student_class)
  );

  const filteredByClass =
    selectedClassFilter === "all"
      ? myStudents
      : myStudents.filter((s) => s.student_class === selectedClassFilter);

  const filteredStudents = filteredByClass.filter(
    (student) =>
      student.full_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.student_class
        ?.toLowerCase()
        .includes(searchTerm.toLowerCase())
  );

  const totalStudents = myStudents.length;

  const totalCoinsGiven = transactions
    .filter((t) =>
      myStudents.some((s) => s.email === t.student_email)
    )
    .reduce((sum, t) => sum + (t.amount || 0), 0);

  const activeStudents = myStudents.filter(
    (s) => (s.coin_balance || 0) > 0
  ).length;

  const teachingClasses = currentTeacher?.teaching_classes || [];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-[#004AAD] mb-2">
            Painel do Professor
          </h1>
          <p className="text-gray-600">Gerencie e premie seus alunos</p>
          {teachingClasses.length > 0 && (
            <p className="text-sm text-gray-500 mt-1">
              Turmas: {teachingClasses.join(", ")}
            </p>
          )}
        </div>

        {error && (
          <Alert variant="destructive" className="mb-6">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>
              Erro ao carregar alunos. Tente recarregar a página.
            </AlertDescription>
          </Alert>
        )}

        {teachingClasses.length === 0 && (
          <Alert className="mb-6 border-orange-200 bg-orange-50">
            <AlertCircle className="h-4 w-4 text-orange-600" />
            <AlertDescription className="text-orange-900">
              <p className="font-semibold mb-1">
                Nenhuma turma configurada
              </p>
              <p className="text-sm">
                Vá em <strong>Perfil</strong> para configurar as turmas
                que você leciona.
              </p>
            </AlertDescription>
          </Alert>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="border-0 shadow-lg bg-gradient-to-br from-blue-500 to-blue-600">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-blue-100 text-sm font-medium mb-1">
                    Meus Alunos
                  </p>
                  <p className="text-4xl font-bold text-white">
                    {totalStudents}
                  </p>
                </div>
                <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center">
                  <Users className="w-8 h-8 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg bg-gradient-to-br from-[#F5B800] to-[#FFD54F]">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-yellow-800 text-sm font-medium mb-1">
                    Moedas Dadas
                  </p>
                  <p className="text-4xl font-bold text-white">
                    {totalCoinsGiven}
                  </p>
                </div>
                <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center">
                  <Award className="w-8 h-8 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg bg-gradient-to-br from-[#00A86B] to-[#00C878]">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-green-100 text-sm font-medium mb-1">
                    Alunos Ativos
                  </p>
                  <p className="text-4xl font-bold text-white">
                    {activeStudents}
                  </p>
                </div>
                <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center">
                  <TrendingUp className="w-8 h-8 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <Input
              placeholder="Buscar aluno por nome..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 h-12 border-2 border-gray-200 focus:border-[#004AAD] rounded-xl"
            />
          </div>
          <Button
            onClick={() => setShowHistory(!showHistory)}
            variant="outline"
            className="h-12 px-6 border-2 border-gray-200 hover:border-[#004AAD] rounded-xl"
          >
            <History className="w-5 h-5 mr-2" />
            {showHistory ? "Ver Alunos" : "Histórico"}
          </Button>
        </div>

        {!showHistory && teachingClasses.length > 0 && (
          <div className="mb-6">
            <Tabs
              value={selectedClassFilter}
              onValueChange={setSelectedClassFilter}
            >
              <TabsList className="bg-white shadow-md border-2 border-gray-100 flex-wrap h-auto">
                <TabsTrigger
                  value="all"
                  className="data-[state=active]:bg-[#004AAD] data-[state=active]:text-white"
                >
                  Todas as Turmas
                </TabsTrigger>
                {teachingClasses.map((className) => (
                  <TabsTrigger
                    key={className}
                    value={className}
                    className="data-[state=active]:bg-[#004AAD] data-[state=active]:text-white"
                  >
                    {className}
                  </TabsTrigger>
                ))}
              </TabsList>
            </Tabs>
          </div>
        )}

        {showHistory ? (
          <TransactionHistory transactions={transactions} />
        ) : (
          <>
            {!isLoading &&
              selectedClassFilter !== "all" &&
              filteredStudents.length > 0 && (
                <Card className="mb-6 border-0 shadow-lg bg-gradient-to-r from-purple-500 to-purple-600">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-purple-100 text-sm font-medium mb-1">
                          Dar moedas para toda turma
                        </p>
                        <p className="text-2xl font-bold text-white">
                          {selectedClassFilter}
                        </p>
                      </div>
                      <Button
                        onClick={() =>
                          setSelectedClassForReward(selectedClassFilter)
                        }
                        className="bg-white text-purple-600 hover:bg-purple-50"
                      >
                        <UsersRound className="w-5 h-5 mr-2" />
                        Premiar Turma
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              )}

            {!isLoading && totalStudents === 0 && (
              <Alert className="mb-6 border-blue-200 bg-blue-50">
                <AlertCircle className="h-4 w-4 text-blue-600" />
                <AlertDescription className="text-blue-900">
                  <p className="font-semibold mb-2">
                    Ainda não há alunos nas suas turmas
                  </p>
                  <p className="text-sm">
                    Alunos das turmas{" "}
                    <strong>{teachingClasses.join(", ")}</strong>{" "}
                    aparecerão aqui quando se cadastrarem.
                  </p>
                </AlertDescription>
              </Alert>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {isLoading ? (
                Array(6)
                  .fill(0)
                  .map((_, i) => (
                    <Card key={i} className="animate-pulse">
                      <CardContent className="p-6">
                        <div className="h-24 bg-gray-200 rounded"></div>
                      </CardContent>
                    </Card>
                  ))
              ) : filteredStudents.length === 0 && searchTerm ? (
                <Card className="col-span-full">
                  <CardContent className="p-12 text-center">
                    <p className="text-gray-500">
                      Nenhum aluno encontrado com "{searchTerm}"
                    </p>
                  </CardContent>
                </Card>
              ) : (
                filteredStudents.map((student) => (
                  <StudentCard
                    key={student.id}
                    student={student}
                    onGiveCoins={() => setSelectedStudent(student)}
                  />
                ))
              )}
            </div>
          </>
        )}

        {selectedStudent && (
          <GiveCoinModal
            student={selectedStudent}
            onClose={() => setSelectedStudent(null)}
          />
        )}

        {selectedClassForReward && (
          <GiveCoinsToClassModal
            className={selectedClassForReward}
            students={myStudents.filter(
              (s) => s.student_class === selectedClassForReward
            )}
            onClose={() => setSelectedClassForReward(null)}
          />
        )}
      </div>
    </div>
  );
}
