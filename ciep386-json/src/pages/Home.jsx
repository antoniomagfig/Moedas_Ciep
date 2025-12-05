import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { base44 } from "@/api/base44Client";
import { createPageUrl } from "@/utils";
import { School, Loader2 } from "lucide-react";

export default function Home() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkUserAndRedirect = async () => {
      try {
        const user = await base44.auth.me();

        if (!user.user_type) {
          navigate(createPageUrl("Welcome"));
          return;
        }

        if (user.user_type === "professor") {
          navigate(createPageUrl("TeacherDashboard"));
        } else {
          navigate(createPageUrl("StudentDashboard"));
        }
      } catch (error) {
        navigate(createPageUrl("Welcome"));
      } finally {
        setLoading(false);
      }
    };

    checkUserAndRedirect();
  }, [navigate]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#004AAD] via-[#0066DD] to-[#F5B800]">
        <div className="text-center">
          <div className="w-20 h-20 bg-white rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-2xl animate-pulse">
            <School className="w-12 h-12 text-[#004AAD]" />
          </div>
          <Loader2 className="w-8 h-8 text-white animate-spin mx-auto" />
          <p className="text-white font-medium mt-4">
            Carregando CIEP 386...
          </p>
        </div>
      </div>
    );
  }

  return null;
}
