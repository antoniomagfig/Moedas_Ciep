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
import { Award, Sparkles } from "lucide-react";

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

export default function GiveCoinModal({ student, onClose }) {
  const [amount, setAmount] = useState(10);
  const [reason, setReason] = useState("");
  const [category, setCategory] = useState("participacao");
  const [showSuccess, setShowSuccess] = useState(false);
  const queryClient = useQueryClient();

  const giveCoinsMutation = useMutation({
    mutationFn: async () => {
      const teacher = await base44.auth.me();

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
        total_coins_earned: (student.total_coins_earned || 0) + amount,
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["students"] });
      queryClient.invalidateQueries({ queryKey: ["transactions"] });
      setShowSuccess(true);
      setTimeout(() => {
        onClose();
      }, 2000);
    },
  });

  const handleSubmit = () => {
    if (!reason || amount <= 0) return;
    giveCoinsMutation.mutate();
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
              {student.full_name} recebeu {amount} moedas CIEP
            </p>
          </div>
        </DialogContent>
      </Dialog>
    );
  }

  return (
    <Dialog open={true} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-2xl">
            <Award className="w-6 h-6 text-[#F5B800]" />
            Dar Moedas CIEP
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6 py-4">
          <div className="bg-blue-50 rounded-xl p-4 border-2 border-blue-100">
            <p className="text-sm text-gray-600 mb-1">Aluno</p>
            <p className="font-bold text-lg text-[#004AAD]">
              {student.full_name}
            </p>
            <p className="text-sm text-gray-500">{student.student_class}</p>
          </div>

          <div className="space-y-2">
            <Label className="text-sm font-medium">
              Quantidade de Moedas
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
              placeholder="Ex: Excelente participação na discussão sobre meio ambiente"
              className="h-24"
            />
          </div>

          <Button
            onClick={handleSubmit}
            disabled={
              !reason || amount <= 0 || giveCoinsMutation.isPending
            }
            className="w-full bg-gradient-to-r from-[#00A86B] to-[#00C878] hover:from-[#008F5A] hover:to-[#00B068] text-white py-6 text-lg font-semibold rounded-xl"
          >
            {giveCoinsMutation.isPending ? (
              "Enviando..."
            ) : (
              <>
                <Sparkles className="w-5 h-5 mr-2" />
                Enviar {amount} Moedas
              </>
            )}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
