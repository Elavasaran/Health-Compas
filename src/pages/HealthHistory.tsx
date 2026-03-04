import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Clock, Activity, FileText } from "lucide-react";
import { format } from "date-fns";

interface HistoryItem {
  id: string;
  symptoms: string[];
  predicted_condition: string;
  severity: string;
  advice: string[];
  created_at: string;
}

export default function HealthHistory() {
  const { user } = useAuth();
  const [items, setItems] = useState<HistoryItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;
    supabase
      .from("health_history")
      .select("*")
      .order("created_at", { ascending: false })
      .then(({ data }) => {
        setItems((data as HistoryItem[]) || []);
        setLoading(false);
      });
  }, [user]);

  const sevColor: Record<string, string> = {
    Low: "bg-secondary/10 text-secondary border-secondary/30",
    Medium: "bg-warning/10 text-warning border-warning/30",
    High: "bg-destructive/10 text-destructive border-destructive/30",
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <div className="mb-8">
        <h1 className="mb-2 text-3xl font-bold">Health History</h1>
        <p className="text-muted-foreground">Review your previous symptom checks and results.</p>
      </div>

      {loading ? (
        <div className="flex justify-center py-20">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
        </div>
      ) : items.length === 0 ? (
        <Card className="border-0 shadow-md">
          <CardContent className="flex flex-col items-center py-16 text-center">
            <FileText className="mb-4 h-12 w-12 text-muted-foreground/40" />
            <h3 className="mb-1 text-lg font-semibold">No History Yet</h3>
            <p className="text-sm text-muted-foreground">Your symptom check results will appear here.</p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {items.map((item) => (
            <Card key={item.id} className="border-0 shadow-md transition-all hover:shadow-lg">
              <CardHeader className="pb-2">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-center gap-3">
                    <div className="rounded-xl bg-primary/10 p-2">
                      <Activity className="h-5 w-5 text-primary" />
                    </div>
                    <CardTitle className="text-lg">{item.predicted_condition}</CardTitle>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className={sevColor[item.severity] || ""}>
                      {item.severity}
                    </Badge>
                    <span className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Clock className="h-3 w-3" />
                      {format(new Date(item.created_at), "MMM d, yyyy h:mm a")}
                    </span>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="mb-2">
                  <span className="text-xs font-medium text-muted-foreground">Symptoms:</span>
                  <div className="mt-1 flex flex-wrap gap-1">
                    {item.symptoms.map((s) => (
                      <Badge key={s} variant="secondary" className="text-xs capitalize">{s}</Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
