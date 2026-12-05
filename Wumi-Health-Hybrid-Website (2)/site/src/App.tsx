import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/hooks/useAuth";
import AdminRoute from "@/components/auth/AdminRoute";
import SignIn from "./pages/SignIn";
import AuthCallback from "./pages/AuthCallback";
import AdminAccessRequests from "./pages/AdminAccessRequests";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

// The public pages are static files. Any URL that is not one of the three app routes is handed
// back to the server, so the app never draws its own copy of a public page.
// shortcut: a repeat within 5 s (a host that serves the app for every URL) shows the 404 instead of
// reloading again; if sessionStorage is blocked on such a host the reload repeats.
function ServerPage() {
  const [stuck, setStuck] = useState(false);
  useEffect(() => {
    const url = window.location.href, now = Date.now();
    let last: [string, number] = ["", 0];
    try { last = JSON.parse(sessionStorage.getItem("wumi-handoff") || '["",0]'); } catch { /* storage blocked */ }
    if (last[0] === url && now - last[1] < 5000) return setStuck(true);
    try { sessionStorage.setItem("wumi-handoff", JSON.stringify([url, now])); } catch { /* storage blocked */ }
    window.location.replace(url);
  }, []);
  return stuck ? <NotFound /> : null;
}

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <a className="skip-link" href="#main">Skip to content</a>
        <BrowserRouter>
          <main id="main" tabIndex={-1}>
            <Routes>
            <Route path="/signin" element={<SignIn />} />
            <Route path="/auth/callback" element={<AuthCallback />} />
            <Route path="/admin/access-requests" element={<AdminRoute><AdminAccessRequests /></AdminRoute>} />
            <Route path="*" element={<ServerPage />} />
            </Routes>
          </main>
        </BrowserRouter>
      </TooltipProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;
