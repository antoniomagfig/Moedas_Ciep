import React, { useState, useEffect } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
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
import { Checkbox } from "@/components/ui/checkbox";
import { Award, TrendingUp } from "lucide-react";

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

export default function Profile() {
  const queryClient = useQueryClient();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({});

  const { data: currentUser } = useQuery({
    queryKey: ["currentUser"],
    queryFn: () => base44.auth.me(),
  });

  useEffect(() => {
    if (currentUser) {
      setFormData({
        full_name: currentUser.full_name || "",
        student_class: currentUser.student_class || "",
        teaching_classes: currentUser.teaching_classes || [],
      });
    }
  }, [currentUser]);

  const updateProfileMutation = useMutation({
    mutationFn: (data) => base44.auth.updateMe(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["currentUser"] });
      queryClient.invalidateQueries({ queryKey: ["currentTeacher"] });
      setIsEditing(false);
    },
  });

  const handleSave = () => {
    updateProfileMutation.mutate(formData);
  };

  const toggleTeachingClass = (className) => {
    setFormData((prev) => ({
      ...prev,
      teaching_classes: prev.teaching_classes?.includes(className)
        ? prev.teaching_classes.filter((c) => c !== className)
        : [...(prev.teaching_classes || []), className],
    }));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 p-4 md:p-8">
      <div className="max-w-3xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-[#004AAD] mb-2">
            Meu Perfil
          </h1>
          <p className="text-gray-600">Gerencie suas informações pessoais</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <Card className="border-0 shadow-lg bg-gradient-to-br from-blue-500 to-blue-600">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-blue-100 text-sm font-medium mb-1">
                    {currentUser?.user_type === "professor"
                      ? "Professor"
                      : "Moedas Atuais"}
                  </p>
                  <p className="text-4xl font-bold text-white">
                    {currentUser?.user_type === "professor"
                      ? "🎓"
                      : `${currentUser?.coin_balance || 0} 🪙`}
                  </p>
                </div>
                <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center">
                  <Award className="w-8 h-8 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>

          {currentUser?.user_type === "aluno" && (
            <Card className="border-0 shadow-lg bg-gradient-to-br from-[#F5B800] to-[#FFD54F]">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-yellow-900 text-sm font-medium mb-1">
                      Total Ganho
                    </p>
                    <p className="text-4xl font-bold text-white">
                      {currentUser?.total_coins_earned || 0} 🪙
                    </p>
                  </div>
                  <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center">
                    <TrendingUp className="w-8 h-8 text-white" />
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        <Card className="border-0 shadow-lg">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Informações Pessoais</CardTitle>
              {!isEditing && (
                <Button onClick={() => setIsEditing(true)} variant="outline">
                  Editar
                </Button>
              )}
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                value={currentUser?.email || ""}
                disabled
                className="bg-gray-50"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="full_name">Nome Completo</Label>
              <Input
                id="full_name"
                value={formData.full_name || ""}
                onChange={(e) =>
                  setFormData({ ...formData, full_name: e.target.value })
                }
                disabled={!isEditing}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="role">Tipo de Usuário</Label>
              <Input
                id="role"
                value={
                  currentUser?.user_type === "professor"
                    ? "Professor"
                    : "Aluno"
                }
                disabled
                className="bg-gray-50"
              />
            </div>

            {currentUser?.user_type === "aluno" && (
              <div className="space-y-2">
                <Label htmlFor="student_class">Turma</Label>
                {isEditing ? (
                  <Select
                    value={formData.student_class || ""}
                    onValueChange={(value) =>
                      setFormData({ ...formData, student_class: value })
                    }
                  >
                    <SelectTrigger>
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
                ) : (
                  <Input
                    value={currentUser?.student_class || ""}
                    disabled
                    className="bg-gray-50"
                  />
                )}
              </div>
            )}

            {currentUser?.user_type === "professor" && (
              <div className="space-y-3">
                <Label>Turmas que você leciona</Label>
                {isEditing ? (
                  <div className="grid grid-cols-2 gap-3 p-4 bg-blue-50 rounded-xl border-2 border-blue-100">
                    {AVAILABLE_CLASSES.map((className) => (
                      <div
                        key={className}
                        className="flex items-center space-x-2"
                      >
                        <Checkbox
                          id={`edit-${className}`}
                          checked={formData.teaching_classes?.includes(
                            className
                          )}
                          onCheckedChange={() =>
                            toggleTeachingClass(className)
                          }
                        />
                        <label
                          htmlFor={`edit-${className}`}
                          className="text-sm font-medium leading-none cursor-pointer"
                        >
                          {className}
                        </label>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="flex flex-wrap gap-2">
                    {currentUser?.teaching_classes?.length > 0 ? (
                      currentUser.teaching_classes.map((className) => (
                        <div
                          key={className}
                          className="px-4 py-2 bg-blue-100 text-blue-800 rounded-lg font-medium"
                        >
                          {className}
                        </div>
                      ))
                    ) : (
                      <p className="text-gray-500 text-sm">
                        Nenhuma turma configurada
                      </p>
                    )}
                  </div>
                )}
              </div>
            )}

            {isEditing && (
              <div className="flex gap-3 pt-4">
                <Button
                  variant="outline"
                  onClick={() => {
                    setIsEditing(false);
                    setFormData({
                      full_name: currentUser?.full_name || "",
                      student_class: currentUser?.student_class || "",
                      teaching_classes:
                        currentUser?.teaching_classes || [],
                    });
                  }}
                  className="flex-1"
                >
                  Cancelar
                </Button>
                <Button
                  onClick={handleSave}
                  disabled={updateProfileMutation.isPending}
                  className="flex-1 bg-gradient-to-r from-[#004AAD] to-[#0066DD]"
                >
                  {updateProfileMutation.isPending
                    ? "Salvando..."
                    : "Salvar"}
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
