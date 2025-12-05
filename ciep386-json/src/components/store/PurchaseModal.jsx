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
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Award, ShoppingBag, Sparkles } from "lucide-react";

export default function PurchaseModal({ reward, user, onClose }) {
  const [showSuccess, setShowSuccess] = useState(false);
  const queryClient = useQueryClient();

  const purchaseMutation = useMutation({
    mutationFn: async () => {
      if (!user || !reward) return;

      if (user.coin_balance < reward.cost) {
        throw new Error("Saldo insuficiente");
      }

      await base44.entities.Purchase.create({
        student_email: user.email,
        student_name: user.full_name,
        reward_id: reward.id,
        reward_name: reward.name,
        cost: reward.cost,
      });

      await base44.entities.User.update(user.id, {
        coin_balance: (user.coin_balance || 0) - reward.cost,
      });

      if (typeof reward.stock === "number") {
        const newStock = reward.stock - 1;
        await base44.entities.Reward.update(reward.id, {
          stock: newStock,
          available: newStock > 0,
        });
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["currentUser"] });
      queryClient.invalidateQueries({ queryKey: ["rewards"] });
      queryClient.invalidateQueries({ queryKey: ["myPurchases"] });
      setShowSuccess(true);
      setTimeout(() => {
        onClose();
      }, 2500);
    },
  });

  const handleConfirm = () => {
    purchaseMutation.mutate();
  };

  if (showSuccess) {
    return (
      <Dialog open={true} onOpenChange={onClose}>
        <DialogContent className="sm:max-w-md">
          <div className="text-center py-8">
            <div className="w-20 h-20 bg-gradient-to-br from-[#F5B800] to-[#FFD54F] rounded-full flex items-center justify-center mx-auto mb-4 animate-bounce">
              <Sparkles className="w-10 h-10 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">
              Compra realizada!
            </h3>
            <p className="text-gray-600">
              Você trocou suas moedas por{" "}
              <strong>{reward.name}</strong>.
            </p>
            <p className="text-sm text-gray-500 mt-2">
              Mostre este comprovante para o professor responsável.
            </p>
          </div>
        </DialogContent>
      </Dialog>
    );
  }

  return (
    <Dialog
      open={true}
      onOpenChange={
        purchaseMutation.isPending
          ? undefined
          : (open) => !open && onClose()
      }
    >
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-2xl">
            <ShoppingBag className="w-6 h-6 text-[#F5B800]" />
            Confirmar Troca
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6 py-4">
          <div className="bg-yellow-50 rounded-xl p-4 border-2 border-yellow-100 flex items-center gap-4">
            <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-2xl flex items-center justify-center flex-shrink-0">
              <Award className="w-7 h-7 text-white" />
            </div>
            <div>
              <p className="text-sm text-gray-600 mb-1">Recompensa</p>
              <p className="font-bold text-lg text-gray-900">
                {reward.name}
              </p>
              <p className="text-sm text-gray-600">
                Custo:{" "}
                <span className="font-semibold text-[#F5B800]">
                  {reward.cost} moedas
                </span>
              </p>
            </div>
          </div>

          <Alert className="border-blue-200 bg-blue-50">
            <AlertDescription className="text-sm text-blue-900">
              Ao confirmar, suas moedas serão descontadas e a compra
              ficará registrada para validação na escola.
            </AlertDescription>
          </Alert>

          <div className="flex gap-3 pt-2">
            <Button
              variant="outline"
              onClick={onClose}
              disabled={purchaseMutation.isPending}
              className="flex-1"
            >
              Cancelar
            </Button>
            <Button
              onClick={handleConfirm}
              disabled={purchaseMutation.isPending}
              className="flex-1 bg-gradient-to-r from-[#F5B800] to-[#FFD54F] text-yellow-900"
            >
              {purchaseMutation.isPending
                ? "Confirmando..."
                : "Confirmar"}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
