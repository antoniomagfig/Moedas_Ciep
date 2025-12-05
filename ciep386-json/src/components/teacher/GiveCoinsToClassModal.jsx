import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { UsersRound, Sparkles, Loader2 } from "lucide-react";
import { Progress } from "@/components/ui/progress";

const QUICK_AMOUNTS = [5, 10, 15, 20, 50];

const CATEGORIES = [
  { value: "participacao", label: "Participação em Aula" },
  { value: "comportamento", label: "Bom Comportamento" },
  { value: "desempenho", label: "Desempenho Acadêmico" },
  { value: "trabalho", label: "Trabalho Entregue" },
  { value: "ajuda_colegas", label: "Ajuda aos Colegas" },
  { value: "criatividade", label: "Criatividade" },
  { value: "outro", label: "Outro" },
];

export default function GiveCoinsToClassModal({
  className,
  students,
  onClose,
}) {
  const [amount, setAmount] = useState(10);
  const [reason, setReason] = useState("");
  const [category, setCategory] = useState("participacao");
  const [isProcessing, setIsProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [showSuccess, setShowSuccess] = useState(false);
  const queryClient = useQueryClient();

  const giveCoinsToClassMutation = useMutation({
    mutationFn: async () => {
      setIsProcessing(true);
      setProgress(0);

      const teacher = await base44.auth.me();
      const totalStudents = students.length;

      for (let i = 0; i < students.length; i++) {
        const student = students[i];

        await base44.entities.CoinTransaction.create({
          student_email: student.email,
          student_name: student.full_name,
          teacher_email: teacher.email,
          teacher_name: teacher.full_name,
          amount: amount,
          reason: reason,
          category: category,
        });

        await base44.entities.User.update(student.id, {
          coin_balance: (student.coin_balance || 0) + amount,
          total_coins_earned:
            (student.total_coins_earned || 0) + amount,
        });

        setProgress(Math.round(((i + 1) / totalStudents) * 100));
      }

      setIsProcessing(false);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["students"] });
      queryClient.invalidateQueries({ queryKey: ["transactions"] });
      setShowSuccess(true);
      setTimeout(() => {
        onClose();
      }, 2500);
    },
  });

  const handleSubmit = () => {
    if (!reason || amount <= 0) return;
    giveCoinsToClassMutation.mutate();
  };

  if (showSuccess) {
    return (
      <Dialog open={true} onOpenChange={onClose}>
        <DialogContent className="sm:max-w-md">
          <div className="text-center py-8">
            <div className="w-20 h-20 bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center mx-auto mb-4 animate-bounce">
              <Sparkles className="w-10 h-10 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">
              Moedas Enviadas!
            </h3>
            <p className="text-gray-600">
              Toda a turma <strong>{className}</strong> recebeu {amount}{" "}
              moedas CIEP
            </p>
            <p className="text-sm text-gray-500 mt-2">
              {students.length} alunos premiados
            </p>
          </div>
        </DialogContent>
      </Dialog>
    );
  }

  return (
    <Dialog
      open={true}
      onOpenChange={isProcessing ? undefined : onClose}
    >
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-2xl">
            <UsersRound className="w-6 h-6 text-purple-600" />
            Dar Moedas para Turma Inteira
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6 py-4">
          <div className="bg-purple-50 rounded-xl p-4 border-2 border-purple-100">
            <p className="text-sm text-gray-600 mb-1">Turma</p>
            <p className="font-bold text-2xl text-purple-600 mb-2">
              {className}
            </p>
            <p className="text-sm text-gray-600">
              <strong>{students.length}</strong> alunos receberão as
              moedas
            </p>
          </div>

          {isProcessing ? (
            <div className="space-y-4">
              <div className="text-center">
                <Loader2 className="w-12 h-12 animate-spin text-purple-600 mx-auto mb-4" />
                <p className="text-lg font-semibold text-gray-900 mb-2">
                  Distribuindo moedas...
                </p>
                <p className="text-sm text-gray-600 mb-4">
                  {Math.round((progress / 100) * students.length)} de{" "}
                  {students.length} alunos
                </p>
                <Progress value={progress} className="h-2" />
              </div>
            </div>
          ) : (
            <>
              <div className="space-y-2">
                <Label className="text-sm font-medium">
                  Quantidade de Moedas por Aluno
                </Label>
                <div className="flex gap-2 flex-wrap mb-3">
                  {QUICK_AMOUNTS.map((value) => (
                    <button
                      key={value}
                      onClick={() => setAmount(value)}
                      className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                        amount === value
                          ? "bg-[#F5B800] text-white shadow-md"
                          : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                      }`}
                    >
                      {value}
                    </button>
                  ))}
                </div>
                <Input
                  type="number"
                  value={amount}
                  onChange={(e) =>
                    setAmount(parseInt(e.target.value) || 0)
                  }
                  min="1"
                  className="text-lg font-semibold h-12"
                />
                <p className="text-sm text-gray-500">
                  Total:{" "}
                  <strong>{amount * students.length}</strong> moedas
                  serão distribuídas
                </p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="category">Categoria</Label>
                <Select value={category} onValueChange={setCategory}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {CATEGORIES.map((cat) => (
                      <SelectItem key={cat.value} value={cat.value}>
                        {cat.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="reason">Motivo</Label>
                <Textarea
                  id="reason"
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  placeholder="Ex: Excelente participação durante toda a semana"
                  className="h-24"
                />
              </div>

              <Button
                onClick={handleSubmit}
                disabled={!reason || amount <= 0}
                className="w-full bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white py-6 text-lg font-semibold rounded-xl"
              >
                <Sparkles className="w-5 h-5 mr-2" />
                Enviar {amount} Moedas para {students.length} Alunos
              </Button>
            </>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
