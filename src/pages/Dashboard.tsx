import { useAuth } from "@/contexts/AuthContext";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { Activity, Clock, Heart, Lightbulb, User, ArrowRight } from "lucide-react";

export default function Dashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const name = user?.user_metadata?.name || user?.email?.split("@")[0] || "User";

  const cards = [
    { icon: Activity, title: "Symptom Checker", desc: "Analyze your symptoms and get health insights", to: "/symptom-checker", color: "bg-primary/10 text-primary" },
    { icon: Clock, title: "Health History", desc: "View your previous symptom checks", to: "/history", color: "bg-secondary/10 text-secondary" },
    { icon: Lightbulb, title: "Health Tips", desc: "Daily tips for a healthier lifestyle", to: "/health-tips", color: "bg-warning/10 text-warning" },
    { icon: User, title: "Profile", desc: "Manage your account and preferences", to: "/profile", color: "bg-accent text-accent-foreground" },
  ];

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <div className="mb-10">
        <h1 className="mb-2 text-3xl font-bold">
          Welcome back, <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">{name}</span> 👋
        </h1>
        <p className="text-muted-foreground">How are you feeling today? Start a symptom check or explore your health dashboard.</p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((c) => (
          <Card key={c.to} className="group cursor-pointer border-0 shadow-md transition-all hover:-translate-y-1 hover:shadow-xl" onClick={() => navigate(c.to)}>
            <CardHeader className="pb-2">
              <div className={`mb-2 inline-flex rounded-xl p-3 ${c.color}`}>
                <c.icon className="h-6 w-6" />
              </div>
              <CardTitle className="text-lg">{c.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="mb-3">{c.desc}</CardDescription>
              <span className="inline-flex items-center gap-1 text-sm font-medium text-primary transition-all group-hover:gap-2">
                Open <ArrowRight className="h-4 w-4" />
              </span>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="mt-10 border-0 bg-gradient-to-r from-primary/5 to-secondary/5 shadow-md">
        <CardContent className="flex flex-col items-center gap-4 p-8 md:flex-row md:justify-between">
          <div className="flex items-center gap-4">
            <Heart className="h-10 w-10 text-primary" />
            <div>
              <h3 className="text-lg font-semibold">Quick Symptom Check</h3>
              <p className="text-sm text-muted-foreground">Not feeling well? Get instant health insights.</p>
            </div>
          </div>
          <Button onClick={() => navigate("/symptom-checker")} className="gap-2">
            Start Now <ArrowRight className="h-4 w-4" />
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
