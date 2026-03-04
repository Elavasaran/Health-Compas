import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Activity, AlertTriangle, CheckCircle2, Info, Loader2, Search, Stethoscope, X } from "lucide-react";
import { toast } from "sonner";

const COMMON_SYMPTOMS = [
  "fever", "headache", "cough", "fatigue", "sore throat",
  "body pain", "nausea", "vomiting",
];

interface AnalysisResult {
  possible_disease: string;
  severity: string;
  advice: string[];
}

export default function SymptomChecker() {
  const { user } = useAuth();
  const [selected, setSelected] = useState<string[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);

  const filtered = COMMON_SYMPTOMS.filter((s) => s.includes(search.toLowerCase()));

  const toggle = (s: string) => {
    setSelected((prev) => prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s]);
    setResult(null);
  };

  const severityConfig: Record<string, { icon: typeof CheckCircle2; className: string }> = {
    Low: { icon: CheckCircle2, className: "border-secondary/30 bg-secondary/10 text-secondary" },
    Medium: { icon: Info, className: "border-warning/30 bg-warning/10 text-warning" },
    High: { icon: AlertTriangle, className: "border-destructive/30 bg-destructive/10 text-destructive" },
  };

  const analyze = async () => {
    if (selected.length === 0) {
      toast.error("Please select at least one symptom");
      return;
    }
    setLoading(true);
    try {
      const { data: mappings, error } = await supabase
        .from("disease_mappings")
        .select("*");

      if (error) throw error;

      // Score each mapping by how many of its symptoms match
      let best: (typeof mappings)[number] | null = null;
      let bestScore = 0;

      for (const m of mappings || []) {
        const symptoms = m.symptoms as string[];
        const matchCount = symptoms.filter((s) => selected.includes(s)).length;
        const score = matchCount / symptoms.length;
        if (matchCount > 0 && score > bestScore) {
          bestScore = score;
          best = m;
        }
      }

      if (!best) {
        toast.info("No matching condition found. Please consult a doctor.");
        setLoading(false);
        return;
      }

      const res: AnalysisResult = {
        possible_disease: best.possible_disease,
        severity: best.severity,
        advice: best.advice as string[],
      };

      setResult(res);

      // Save to history
      if (user) {
        await supabase.from("health_history").insert({
          user_id: user.id,
          symptoms: selected,
          predicted_condition: res.possible_disease,
          severity: res.severity,
          advice: res.advice,
        });
      }
    } catch (err: any) {
      toast.error(err.message || "Analysis failed");
    } finally {
      setLoading(false);
    }
  };

  const SevIcon = result ? severityConfig[result.severity]?.icon || Info : Info;
  const sevClass = result ? severityConfig[result.severity]?.className || "" : "";

  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <div className="mb-8">
        <h1 className="mb-2 text-3xl font-bold">Symptom Checker</h1>
        <p className="text-muted-foreground">Select your symptoms below and click analyze to get AI-powered health insights.</p>
      </div>

      <Card className="mb-6 border-0 shadow-md">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg">
            <Search className="h-5 w-5 text-primary" /> Select Symptoms
          </CardTitle>
          <CardDescription>Choose all symptoms you are currently experiencing.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Input placeholder="Search symptoms..." value={search} onChange={(e) => setSearch(e.target.value)} />
          <div className="flex flex-wrap gap-2">
            {filtered.map((s) => (
              <Badge
                key={s}
                variant={selected.includes(s) ? "default" : "outline"}
                className="cursor-pointer select-none px-3 py-1.5 text-sm capitalize transition-all hover:scale-105"
                onClick={() => toggle(s)}
              >
                {s}
                {selected.includes(s) && <X className="ml-1 h-3 w-3" />}
              </Badge>
            ))}
          </div>

          {selected.length > 0 && (
            <div className="rounded-lg border bg-muted/50 p-3">
              <p className="mb-1 text-xs font-medium text-muted-foreground">Selected ({selected.length}):</p>
              <p className="text-sm font-medium capitalize">{selected.join(", ")}</p>
            </div>
          )}

          <Button onClick={analyze} disabled={loading || selected.length === 0} className="w-full gap-2">
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Stethoscope className="h-4 w-4" />}
            {loading ? "Analyzing..." : "Analyze Symptoms"}
          </Button>
        </CardContent>
      </Card>

      {result && (
        <Card className={`border-2 shadow-lg ${sevClass}`}>
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-card p-3 shadow-sm">
                <Activity className="h-6 w-6 text-primary" />
              </div>
              <div>
                <CardTitle className="text-xl">{result.possible_disease}</CardTitle>
                <div className="mt-1 flex items-center gap-2">
                  <SevIcon className="h-4 w-4" />
                  <span className="text-sm font-medium">Severity: {result.severity}</span>
                </div>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <h4 className="mb-3 font-semibold">Recommended Actions:</h4>
            <ul className="space-y-2">
              {result.advice.map((a, i) => (
                <li key={i} className="flex items-start gap-2 text-sm">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-secondary" />
                  {a}
                </li>
              ))}
            </ul>
            <div className="mt-6 rounded-lg border bg-card p-4 text-sm text-muted-foreground">
              <strong>⚠️ Disclaimer:</strong> This is for educational purposes only and not a substitute for professional medical advice. Always consult a doctor.
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
