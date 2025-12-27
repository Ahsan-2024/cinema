import { useAuth } from "@/hooks/use-auth";
import { useLocation } from "wouter";
import { ShieldAlert, Users, Film, Calendar } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function AdminDashboard() {
  const { user } = useAuth();
  const [, setLocation] = useLocation();

  if (!user || user.role !== "admin") {
    // In real app, proper redirect or 403 page
    setLocation("/");
    return null;
  }

  return (
    <div className="min-h-screen bg-background pb-20 pt-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="mb-10">
            <h1 className="text-3xl font-display font-bold">Admin Dashboard</h1>
            <p className="text-muted-foreground">Overview of system stats</p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
            <Card className="bg-card/50 border-white/10">
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                    <CardTitle className="text-sm font-medium text-muted-foreground">Total Bookings</CardTitle>
                    <Calendar className="h-4 w-4 text-primary" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">1,234</div>
                    <p className="text-xs text-muted-foreground">+20.1% from last month</p>
                </CardContent>
            </Card>
            
            <Card className="bg-card/50 border-white/10">
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                    <CardTitle className="text-sm font-medium text-muted-foreground">Active Movies</CardTitle>
                    <Film className="h-4 w-4 text-primary" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">24</div>
                    <p className="text-xs text-muted-foreground">+2 new this week</p>
                </CardContent>
            </Card>

            <Card className="bg-card/50 border-white/10">
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                    <CardTitle className="text-sm font-medium text-muted-foreground">Users</CardTitle>
                    <Users className="h-4 w-4 text-primary" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">573</div>
                    <p className="text-xs text-muted-foreground">+12 since yesterday</p>
                </CardContent>
            </Card>
        </div>

        <div className="mt-8 p-10 bg-card/30 rounded-xl border border-white/5 border-dashed text-center">
            <ShieldAlert className="w-10 h-10 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold">Admin Area Under Construction</h3>
            <p className="text-muted-foreground">CRUD operations for movies and showtimes coming soon.</p>
        </div>
    </div>
  );
}
