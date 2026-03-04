import { Card, CardContent } from "@/components/ui/card";
import { Droplets, Dumbbell, Apple, Moon, Brain, Sun, Heart, Shield } from "lucide-react";

const tips = [
  { icon: Droplets, title: "Stay Hydrated", desc: "Drink at least 8 glasses of water daily. Proper hydration aids digestion, circulation, and temperature regulation.", color: "bg-primary/10 text-primary" },
  { icon: Dumbbell, title: "Exercise Regularly", desc: "Aim for 30 minutes of moderate activity daily. Regular exercise boosts immunity and mental health.", color: "bg-secondary/10 text-secondary" },
  { icon: Apple, title: "Balanced Diet", desc: "Eat a variety of fruits, vegetables, whole grains, and lean proteins. Limit processed foods and sugar.", color: "bg-warning/10 text-warning" },
  { icon: Moon, title: "Quality Sleep", desc: "Get 7-8 hours of quality sleep each night. Good sleep is essential for recovery and cognitive function.", color: "bg-accent text-accent-foreground" },
  { icon: Brain, title: "Mental Wellness", desc: "Practice mindfulness or meditation. Take breaks from screens and manage stress through relaxation techniques.", color: "bg-primary/10 text-primary" },
  { icon: Sun, title: "Vitamin D", desc: "Get safe sun exposure or take supplements. Vitamin D supports bone health and immune function.", color: "bg-warning/10 text-warning" },
  { icon: Heart, title: "Heart Health", desc: "Monitor your blood pressure and cholesterol. Reduce sodium intake and avoid smoking.", color: "bg-destructive/10 text-destructive" },
  { icon: Shield, title: "Hygiene Practices", desc: "Wash hands frequently, maintain oral hygiene, and keep your living spaces clean to prevent infections.", color: "bg-secondary/10 text-secondary" },
];

export default function HealthTips() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <div className="mb-8">
        <h1 className="mb-2 text-3xl font-bold">Health Tips</h1>
        <p className="text-muted-foreground">Daily tips for maintaining a healthy and balanced lifestyle.</p>
      </div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {tips.map((t) => (
          <Card key={t.title} className="border-0 shadow-md transition-all hover:-translate-y-1 hover:shadow-xl">
            <CardContent className="p-6">
              <div className={`mb-4 inline-flex rounded-xl p-3 ${t.color}`}>
                <t.icon className="h-6 w-6" />
              </div>
              <h3 className="mb-2 font-semibold">{t.title}</h3>
              <p className="text-sm text-muted-foreground">{t.desc}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
