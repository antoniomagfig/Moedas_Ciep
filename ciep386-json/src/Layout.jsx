import React from "react";
import { Link, useLocation } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { School, Home, Store, Trophy, User, LogOut } from "lucide-react";
import { base44 } from "@/api/base44Client";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  SidebarFooter,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";

export default function Layout({ children, currentPageName }) {
  const location = useLocation();
  const [currentUser, setCurrentUser] = React.useState(null);

  React.useEffect(() => {
    const loadUser = async () => {
      try {
        const user = await base44.auth.me();
        setCurrentUser(user);
      } catch (error) {
        console.error("Erro ao carregar usuário:", error);
      }
    };
    loadUser();
  }, []);

  const handleLogout = async () => {
    await base44.auth.logout();
    window.location.href = createPageUrl("Welcome");
  };

  const studentNav = [
    { title: "Início", url: createPageUrl("StudentDashboard"), icon: Home },
    { title: "Loja CIEP", url: createPageUrl("Store"), icon: Store },
    { title: "Ranking", url: createPageUrl("Ranking"), icon: Trophy },
    { title: "Perfil", url: createPageUrl("Profile"), icon: User },
  ];

  const teacherNav = [
    { title: "Painel", url: createPageUrl("TeacherDashboard"), icon: Home },
    { title: "Ranking", url: createPageUrl("Ranking"), icon: Trophy },
    { title: "Perfil", url: createPageUrl("Profile"), icon: User },
  ];

  const navigationItems =
    currentUser?.user_type === "professor" ? teacherNav : studentNav;

  return (
    <SidebarProvider>
      <style>{`
        :root {
          --ciep-blue: #004AAD;
          --ciep-gold: #F5B800;
          --ciep-green: #00A86B;
          --ciep-light: #F5F5F5;
        }
      `}</style>

      <div className="min-h-screen flex w-full bg-gradient-to-br from-blue-50 via-white to-yellow-50">
        <Sidebar className="border-r border-gray-200 bg-white/80 backdrop-blur-lg">
          <SidebarHeader className="border-b border-gray-200 p-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-[#004AAD] to-[#0066DD] rounded-2xl flex items-center justify-center shadow-lg">
                <School className="w-7 h-7 text-white" />
              </div>
              <div>
                <h2 className="font-bold text-xl text-[#004AAD]">CIEP 386</h2>
                <p className="text-xs text-gray-500">Sistema de Moedas</p>
              </div>
            </div>
          </SidebarHeader>

          <SidebarContent className="p-3">
            <SidebarGroup>
              <SidebarGroupContent>
                <SidebarMenu>
                  {navigationItems.map((item) => (
                    <SidebarMenuItem key={item.title}>
                      <SidebarMenuButton
                        asChild
                        className={`hover:bg-blue-50 hover:text-[#004AAD] transition-all duration-200 rounded-xl mb-1 ${
                          location.pathname === item.url
                            ? "bg-gradient-to-r from-blue-100 to-blue-50 text-[#004AAD] shadow-sm"
                            : ""
                        }`}
                      >
                        <Link
                          to={item.url}
                          className="flex items-center gap-3 px-4 py-3"
                        >
                          <item.icon className="w-5 h-5" />
                          <span className="font-medium">{item.title}</span>
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>

            {currentUser?.user_type === "aluno" && (
              <div className="mt-6 mx-3 p-4 bg-gradient-to-br from-[#F5B800] to-[#FFD54F] rounded-2xl shadow-md">
                <div className="text-center">
                  <p className="text-xs font-medium text-gray-700 mb-1">
                    Suas Moedas CIEP
                  </p>
                  <div className="flex items-center justify-center gap-2">
                    <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
                      <span className="text-lg">🪙</span>
                    </div>
                    <p className="text-3xl font-bold text-[#004AAD]">
                      {currentUser?.coin_balance || 0}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </SidebarContent>

          <SidebarFooter className="border-t border-gray-200 p-4">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-sm">
                  {currentUser?.full_name?.charAt(0) || "U"}
                </span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-medium text-gray-900 text-sm truncate">
                  {currentUser?.full_name || "Usuário"}
                </p>
                <p className="text-xs text-gray-500 truncate">
                  {currentUser?.user_type === "professor"
                    ? "Professor"
                    : `Aluno - ${
                        currentUser?.student_class || "Turma"
                      }`}
                </p>
              </div>
            </div>
            <button
              onClick={handleLogout}
              className="w-full flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium text-red-600 hover:bg-red-50 rounded-lg transition-colors"
            >
              <LogOut className="w-4 h-4" />
              Sair
            </button>
          </SidebarFooter>
        </Sidebar>

        <main className="flex-1 flex flex-col">
          <header className="bg-white/80 backdrop-blur-lg border-b border-gray-200 px-6 py-4 md:hidden">
            <div className="flex items-center gap-4">
              <SidebarTrigger className="hover:bg-gray-100 p-2 rounded-lg transition-colors" />
              <h1 className="text-xl font-bold text-[#004AAD]">
                CIEP 386
              </h1>
            </div>
          </header>

          <div className="flex-1 overflow-auto">{children}</div>
        </main>
      </div>
    </SidebarProvider>
  );
}
