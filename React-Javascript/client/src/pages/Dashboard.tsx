import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Heart, Activity, Moon, TrendingUp, LogOut } from "lucide-react";
import smartwatch from "@assets/smartwatch.png";

export default function Dashboard() {
  const { data: user, isLoading: userLoading } = useQuery({
    queryKey: ["user"],
    queryFn: async () => {
      const res = await fetch("/api/auth/user");
      if (!res.ok) {
        if (res.status === 401) {
          window.location.href = "/";
          return null;
        }
        throw new Error("Failed to fetch user");
      }
      return res.json();
    },
  });

  const { data: healthData } = useQuery({
    queryKey: ["health-data", user?.id],
    queryFn: async () => {
      const res = await fetch("/api/health-data");
      if (!res.ok) throw new Error("Failed to fetch health data");
      return res.json();
    },
    enabled: !!user,
  });

  const handleLogout = () => {
    window.location.href = "/api/auth/logout";
  };

  if (userLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-pulse text-xl">Loading...</div>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  const stats = [
    {
      title: "Heart Rate",
      value: healthData?.heartRate ? `${healthData.heartRate} bpm` : "N/A",
      icon: Heart,
      color: "text-red-500",
    },
    {
      title: "Steps Today",
      value: healthData?.steps ? healthData.steps.toLocaleString() : "N/A",
      icon: Activity,
      color: "text-blue-500",
    },
    {
      title: "Sleep",
      value: healthData?.sleepHours ? `${healthData.sleepHours}h` : "N/A",
      icon: Moon,
      color: "text-purple-500",
    },
    {
      title: "Stress Level",
      value: healthData?.stressLevel ? `${healthData.stressLevel}/10` : "N/A",
      icon: TrendingUp,
      color: "text-orange-500",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
      <div className="container mx-auto px-6 py-8">
        <div className="flex justify-between items-center mb-8">
          <div className="flex items-center gap-4">
            {user.picture && (
              <img
                src={user.picture}
                alt={user.name || "User"}
                className="w-16 h-16 rounded-full border-2 border-primary"
              />
            )}
            <div>
              <h1 className="text-3xl font-bold text-foreground">Welcome back, {user.name}!</h1>
              <p className="text-muted-foreground">{user.email}</p>
            </div>
          </div>
          <Button onClick={handleLogout} variant="outline">
            <LogOut className="w-4 h-4 mr-2" />
            Logout
          </Button>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat) => (
            <Card key={stat.title}>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
                <stat.icon className={`w-5 h-5 ${stat.color}`} />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Your Smart Watch</CardTitle>
              <CardDescription>
                Monitor your health and emotions in real-time
              </CardDescription>
            </CardHeader>
            <CardContent className="flex justify-center">
              <img
                src={smartwatch}
                alt="Smart Watch"
                className="w-64 h-64 object-contain"
              />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Emotional State</CardTitle>
              <CardDescription>
                Your current emotional state based on AI analysis
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Current Emotion:</span>
                  <span className="text-lg font-bold capitalize">
                    {healthData?.emotionState || "Not recorded"}
                  </span>
                </div>
                <div className="text-sm text-muted-foreground">
                  {healthData?.recordedAt
                    ? `Last updated: ${new Date(healthData.recordedAt).toLocaleString()}`
                    : "No data available yet"}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
