import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useNavigate } from "react-router-dom";
import { Heart, Activity, Shield, Clock, ArrowRight, Stethoscope, Brain, FileText } from "lucide-react";

export default function Landing() {
  const navigate = useNavigate();

  const features = [
    { icon: Stethoscope, title: "Symptom Analysis", desc: "Enter your symptoms and get AI-powered health insights instantly." },
    { icon: Brain, title: "Smart Matching", desc: "Advanced algorithm matches symptoms against a medical knowledge base." },
    { icon: FileText, title: "Health History", desc: "Track all your symptom checks and monitor your health over time." },
    { icon: Shield, title: "Private & Secure", desc: "Your health data is encrypted and protected with enterprise security." },
  ];

  const steps = [
    { num: "01", title: "Create Account", desc: "Sign up in seconds with your email." },
    { num: "02", title: "Enter Symptoms", desc: "Select from common symptoms or search." },
    { num: "03", title: "Get Insights", desc: "Receive AI-powered health analysis." },
    { num: "04", title: "Take Action", desc: "Follow personalized advice and tips." },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary/5 via-background to-secondary/5 px-4 py-24 md:py-36">
        <div className="absolute -top-40 right-0 h-96 w-96 rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute -bottom-40 left-0 h-96 w-96 rounded-full bg-secondary/10 blur-3xl" />
        <div className="relative mx-auto max-w-5xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border bg-card px-4 py-1.5 text-sm font-medium text-muted-foreground">
            <Activity className="h-4 w-4 text-primary" /> AI-Powered Health Insights
          </div>
          <h1 className="mb-6 text-4xl font-extrabold tracking-tight md:text-6xl lg:text-7xl">
            Your Personal{" "}
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Health Assistant
            </span>
          </h1>
          <p className="mx-auto mb-10 max-w-2xl text-lg text-muted-foreground md:text-xl">
            Check your symptoms and get AI-powered health insights. Fast, accurate, and private — your health companion available 24/7.
          </p>
          <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <Button size="lg" onClick={() => navigate("/auth?tab=register")} className="gap-2 px-8 text-base">
              Start Symptom Check <ArrowRight className="h-5 w-5" />
            </Button>
            <Button size="lg" variant="outline" onClick={() => navigate("/auth")} className="px-8 text-base">
              Login
            </Button>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="px-4 py-20 md:py-28">
        <div className="mx-auto max-w-6xl">
          <div className="mb-14 text-center">
            <h2 className="mb-3 text-3xl font-bold md:text-4xl">Powerful Features</h2>
            <p className="text-muted-foreground">Everything you need for proactive health management.</p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((f) => (
              <Card key={f.title} className="group border-0 bg-gradient-to-br from-card to-muted/30 shadow-md transition-all hover:-translate-y-1 hover:shadow-xl">
                <CardContent className="p-6">
                  <div className="mb-4 inline-flex rounded-xl bg-primary/10 p-3">
                    <f.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="mb-2 font-semibold">{f.title}</h3>
                  <p className="text-sm text-muted-foreground">{f.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="bg-muted/30 px-4 py-20 md:py-28">
        <div className="mx-auto max-w-5xl">
          <div className="mb-14 text-center">
            <h2 className="mb-3 text-3xl font-bold md:text-4xl">How It Works</h2>
            <p className="text-muted-foreground">Four simple steps to better health awareness.</p>
          </div>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s) => (
              <div key={s.num} className="text-center">
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary text-xl font-bold text-primary-foreground">
                  {s.num}
                </div>
                <h3 className="mb-1 font-semibold">{s.title}</h3>
                <p className="text-sm text-muted-foreground">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-4 py-20 md:py-28">
        <div className="mx-auto max-w-3xl rounded-3xl bg-gradient-to-r from-primary to-secondary p-10 text-center text-primary-foreground md:p-16">
          <Heart className="mx-auto mb-6 h-12 w-12" />
          <h2 className="mb-4 text-3xl font-bold md:text-4xl">Ready to Take Control?</h2>
          <p className="mb-8 text-primary-foreground/80">Join thousands using HealthPal for proactive health management.</p>
          <Button size="lg" variant="secondary" onClick={() => navigate("/auth?tab=register")} className="gap-2 px-8 text-base font-semibold">
            Get Started Free <ArrowRight className="h-5 w-5" />
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t px-4 py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 text-sm text-muted-foreground md:flex-row md:justify-between">
          <div className="flex items-center gap-2 font-semibold text-foreground">
            <Heart className="h-5 w-5 text-primary" fill="hsl(var(--primary))" /> HealthPal
          </div>
          <p>© 2026 HealthPal. For educational purposes only. Not medical advice.</p>
        </div>
      </footer>
    </div>
  );
}
