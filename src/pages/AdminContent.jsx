import { Link } from "react-router-dom";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { base44 } from "@/api/base44Client";
import { LogOut } from "lucide-react";
import { useAuth } from "@/lib/AuthContext";
import DownloadRequests from "@/components/admin/DownloadRequests";
import ContentManager from "@/components/admin/ContentManager";
import { CONTENT_TYPES } from "@/components/admin/contentConfig";

export default function AdminContent() {
  const { user } = useAuth();
  const isAdmin = user?.role === "admin";
  return (
    <div className="min-h-screen bg-muted/40">
      <header className="border-b bg-white">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-4 py-3">
          <h1 className="text-lg font-semibold">Content Manager</h1>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" asChild><Link to="/">View site</Link></Button>
            <Button variant="outline" size="sm" onClick={() => base44.auth.logout("/")}>
              <LogOut className="mr-2 h-4 w-4" /> Log out
            </Button>
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-5xl px-4 py-6">
        <Tabs defaultValue="case">
          <TabsList className="mb-4">
            {Object.entries(CONTENT_TYPES).map(([k, c]) => (
              <TabsTrigger key={k} value={k}>{c.label}</TabsTrigger>
            ))}
            {isAdmin && <TabsTrigger value="downloads">Download Requests</TabsTrigger>}
          </TabsList>
          {Object.entries(CONTENT_TYPES).map(([k, c]) => (
            <TabsContent key={k} value={k}><ContentManager config={c} /></TabsContent>
          ))}
          {isAdmin && <TabsContent value="downloads"><DownloadRequests /></TabsContent>}
        </Tabs>
      </main>
    </div>
  );
}