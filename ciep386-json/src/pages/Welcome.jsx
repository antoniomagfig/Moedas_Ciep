import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { useNavigate } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Checkbox } from "@/components/ui/checkbox";
import {
  School,
  Users,
  GraduationCap,
  Sparkles,
  AlertCircle,
  Lock,
} from "lucide-react";

const PROFESSOR_CODE = "CIEP386Professor2025";
const AVAILABLE_CLASSES = [
  "6º A",
  "6º B",
  "7º A",
  "7º B",
  "8º A",
  "8º B",
  "9º A",
  "9º B",
];

export default function Welcome() {
  const navigate = useNavigate();
  const [userType, setUserType] = useState("");
  const [studentClass, setStudentClass] = useState("");
  const [professorCode, setProfessorCode] = useState("");
  const [teachingClasses, setTeachingClasses] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const toggleTeachingClass = (className) => {
    setTeachingClasses((prev) =>
      prev.includes(className)
        ? prev.filter((c) => c !== className)
        : [...prev, className]
    );
  };

  const handleSetup = async () => {
    if (!userType) {
      setError("Por favor, selecione se você é professor ou aluno");
      return;
    }

    if (userType === "professor" && professorCode !== PROFESSOR_CODE) {
      setError(
        "Código de professor inválido. Verifique com a coordenação da escola."
      );
      return;
    }

    if (userType === "professor" && teachingClasses.length === 0) {
      setError(
        "Por favor, selecione pelo menos uma turma que você leciona"
      );
      return;
    }

    if (userType === "aluno" && !studentClass) {
      setError("Por favor, selecione sua turma");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const updateData = { user_type: userType };

      if (userType === "professor") {
        updateData.teaching_classes = teachingClasses;
      }

      if (userType === "aluno" && studentClass) {
        updateData.student_class = studentClass;
        updateData.coin_balance = 0;
        updateData.total_coins_earned = 0;
      }

      await base44.auth.updateMe(updateData);

      if (userType === "professor") {
        navigate(createPageUrl("TeacherDashboard"));
      } else {
        navigate(createPageUrl("StudentDashboard"));
      }
    } catch (err) {
      console.error("Erro ao configurar perfil:", err);
      setError("Erro ao configurar perfil. Tente novamente.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-[#004AAD] via-[#0066DD] to-[#F5B800] relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-white/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-yellow-400/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      <Card className="w-full max-w-md shadow-2xl border-0 bg-white/95 backdrop-blur-lg relative z-10">
        <CardHeader className="text-center pb-4">
          <div className="w-20 h-20 bg-gradient-to-br from-[#004AAD] to-[#0066DD] rounded-3xl flex items-center justify-center mx-auto mb-4 shadow-lg">
            <School className="w-12 h-12 text-white" />
          </div>
          <CardTitle className="text-3xl font-bold text-[#004AAD] mb-2">
            Bem-vindo ao CIEP 386
          </CardTitle>
          <p className="text-gray-600">Configure seu perfil para começar</p>
        </CardHeader>

        <CardContent className="space-y-6">
          {error && (
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          <div className="space-y-2">
            <Label className="text-sm font-medium text-gray-700">
              Você é:
            </Label>
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => {
                  setUserType("professor");
                  setProfessorCode("");
                  setError("");
                }}
                className={`p-4 rounded-xl border-2 transition-all duration-200 ${
                  userType === "professor"
                    ? "border-[#004AAD] bg-blue-50 shadow-md"
                    : "border-gray-200 hover:border-gray-300"
                }`}
              >
                <Users
                  className={`w-8 h-8 mx-auto mb-2 ${
                    userType === "professor"
                      ? "text-[#004AAD]"
                      : "text-gray-400"
                  }`}
                />
                <p
                  className={`font-medium text-sm ${
                    userType === "professor"
                      ? "text-[#004AAD]"
                      : "text-gray-600"
                  }`}
                >
                  Professor
                </p>
              </button>

              <button
                onClick={() => {
                  setUserType("aluno");
                  setProfessorCode("");
                  setTeachingClasses([]);
                  setError("");
                }}
                className={`p-4 rounded-xl border-2 transition-all duration-200 ${
                  userType === "aluno"
                    ? "border-[#F5B800] bg-yellow-50 shadow-md"
                    : "border-gray-200 hover:border-gray-300"
                }`}
              >
                <GraduationCap
                  className={`w-8 h-8 mx-auto mb-2 ${
                    userType === "aluno"
                      ? "text-[#F5B800]"
                      : "text-gray-400"
                  }`}
                />
                <p
                  className={`font-medium text-sm ${
                    userType === "aluno"
                      ? "text-[#F5B800]"
                      : "text-gray-600"
                  }`}
                >
                  Aluno
                </p>
              </button>
            </div>
          </div>

          {userType === "professor" && (
            <>
              <div className="space-y-2 animate-in slide-in-from-top duration-300">
                <Label
                  htmlFor="code"
                  className="text-sm font-medium text-gray-700 flex items-center gap-2"
                >
                  <Lock className="w-4 h-4" />
                  Código de Professor
                </Label>
                <Input
                  id="code"
                  type="password"
                  value={professorCode}
                  onChange={(e) => {
                    setProfessorCode(e.target.value);
                    setError("");
                  }}
                  placeholder="Digite o código de verificação"
                  className="h-12"
                />
                <p className="text-xs text-gray-500">
                  Entre em contato com a coordenação se não tiver o código
                </p>
              </div>

              {professorCode === PROFESSOR_CODE && (
                <div className="space-y-3 animate-in slide-in-from-top duration-300">
                  <Label className="text-sm font-medium text-gray-700">
                    Turmas que você leciona:
                  </Label>
                  <div className="grid grid-cols-2 gap-3 p-4 bg-blue-50 rounded-xl border-2 border-blue-100">
                    {AVAILABLE_CLASSES.map((className) => (
                      <div
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleTeachingClass(className);
                        }}
                        key={className}
                        className="flex items-center space-x-2"
                      >
                        <Checkbox
                          id={className}
                          checked={teachingClasses.includes(className)}
                          onCheckedChange={() =>
                            toggleTeachingClass(className)
                          }
                        />
                        <label
                          htmlFor={className}
                          className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
                        >
                          {className}
                        </label>
                      </div>
                    ))}
                  </div>
                  {teachingClasses.length > 0 && (
                    <p className="text-xs text-blue-600 font-medium">
                      ✓ {teachingClasses.length} turma(s) selecionada(s)
                    </p>
                  )}
                </div>
              )}
            </>
          )}

          {userType === "aluno" && (
            <div className="space-y-2 animate-in slide-in-from-top duration-300">
              <Label
                htmlFor="class"
                className="text-sm font-medium text-gray-700"
              >
                Sua Turma
              </Label>
              <Select value={studentClass} onValueChange={setStudentClass}>
                <SelectTrigger className="h-12">
                  <SelectValue placeholder="Selecione sua turma" />
                </SelectTrigger>
                <SelectContent>
                  {AVAILABLE_CLASSES.map((className) => (
                    <SelectItem key={className} value={className}>
                      {className}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          )}

          <Button
            onClick={handleSetup}
            disabled={
              !userType ||
              (userType === "aluno" && !studentClass) ||
              (userType === "professor" &&
                (!professorCode || teachingClasses.length === 0)) ||
              loading
            }
            className="w-full bg-gradient-to-r from-[#004AAD] to-[#0066DD] hover:from-[#003580] hover:to-[#0055BB] text-white py-6 text-lg font-semibold rounded-xl shadow-lg transition-all duration-200"
          >
            {loading ? (
              "Configurando..."
            ) : (
              <>
                <Sparkles className="w-5 h-5 mr-2" />
                Começar
              </>
            )}
          </Button>

          <div className="text-center pt-4 border-t border-gray-200">
            <p className="text-xs text-gray-500">
              Sistema de Moedas Sociais • CIEP 386
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
