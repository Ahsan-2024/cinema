import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Navbar } from "@/components/Navbar";

// Pages
import Home from "@/pages/Home";
import AllMovies from "@/pages/AllMovies";
import MovieDetails from "@/pages/MovieDetails";
import BookingPage from "@/pages/BookingPage";
import AuthPage from "@/pages/AuthPage";
import MyTickets from "@/pages/MyTickets";
import AdminDashboard from "@/pages/AdminDashboard";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/movies" component={AllMovies} />
      <Route path="/movie/:id" component={MovieDetails} />
      <Route path="/book/:showtimeId" component={BookingPage} />
      <Route path="/auth" component={AuthPage} />
      <Route path="/tickets" component={MyTickets} />
      <Route path="/admin" component={AdminDashboard} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <div className="min-h-screen bg-background text-foreground font-sans selection:bg-primary selection:text-white">
          <Navbar />
          <main>
            <Router />
          </main>
          <Toaster />
        </div>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
