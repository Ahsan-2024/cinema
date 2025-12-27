import { useBookings } from "@/hooks/use-bookings";
import { Loader2, Ticket as TicketIcon, Calendar, MapPin, Clock, QrCode } from "lucide-react";
import { format } from "date-fns";
import { Card, CardContent } from "@/components/ui/card";
import { useAuth } from "@/hooks/use-auth";
import { useLocation } from "wouter";

export default function MyTickets() {
  const { data: bookings, isLoading } = useBookings();
  const { user, isLoading: authLoading } = useAuth();
  const [, setLocation] = useLocation();

  if (isLoading || authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Loader2 className="w-10 h-10 animate-spin text-primary" />
      </div>
    );
  }

  if (!user) {
    setLocation("/auth");
    return null;
  }

  return (
    <div className="min-h-screen bg-background pb-20 pt-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="mb-10">
            <h1 className="text-3xl font-display font-bold">My Tickets</h1>
            <p className="text-muted-foreground">Manage your upcoming shows and history</p>
        </div>

        {bookings && bookings.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {bookings.map((booking) => (
                    <Card key={booking.id} className="overflow-hidden border-white/10 bg-card/50 hover:bg-card hover:border-primary/30 transition-all group">
                        <div className="relative h-2 bg-gradient-to-r from-primary to-purple-600" />
                        <CardContent className="p-0">
                            <div className="p-6 pb-4">
                                <div className="flex justify-between items-start mb-4">
                                    <div>
                                        <h3 className="font-bold text-lg group-hover:text-primary transition-colors">Movie Title</h3>
                                        <div className="flex items-center text-sm text-muted-foreground mt-1">
                                            <MapPin className="w-3 h-3 mr-1" />
                                            <span>Cinema Location</span>
                                        </div>
                                    </div>
                                    <div className="bg-secondary p-2 rounded-lg">
                                        <TicketIcon className="w-5 h-5 text-primary" />
                                    </div>
                                </div>
                                
                                <div className="space-y-3 mb-6">
                                    <div className="flex items-center justify-between text-sm">
                                        <div className="flex items-center gap-2 text-muted-foreground">
                                            <Calendar className="w-4 h-4" />
                                            <span>Date</span>
                                        </div>
                                        <span className="font-medium">Dec 24, 2024</span>
                                    </div>
                                    <div className="flex items-center justify-between text-sm">
                                        <div className="flex items-center gap-2 text-muted-foreground">
                                            <Clock className="w-4 h-4" />
                                            <span>Time</span>
                                        </div>
                                        <span className="font-medium">8:00 PM</span>
                                    </div>
                                    <div className="flex items-center justify-between text-sm">
                                        <div className="flex items-center gap-2 text-muted-foreground">
                                            <span className="w-4 text-center font-bold">#</span>
                                            <span>Seats</span>
                                        </div>
                                        <span className="font-medium font-mono text-primary">
                                            {(booking.seats as string[]).join(", ")}
                                        </span>
                                    </div>
                                </div>
                            </div>
                            
                            <div className="bg-black/20 p-4 border-t border-white/5 flex items-center justify-between border-dashed">
                                <div className="text-xs text-muted-foreground">
                                    Booking ID: <span className="font-mono text-foreground select-all">#{booking.id.toString().padStart(6, '0')}</span>
                                </div>
                                <div className="flex items-center gap-2 text-primary text-xs font-bold uppercase tracking-wider cursor-pointer hover:underline">
                                    <QrCode className="w-4 h-4" />
                                    View Ticket
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>
        ) : (
            <div className="text-center py-20 bg-card/30 rounded-3xl border border-white/5 border-dashed">
                <TicketIcon className="w-16 h-16 text-muted-foreground/30 mx-auto mb-4" />
                <h3 className="text-xl font-bold mb-2">No tickets yet</h3>
                <p className="text-muted-foreground">Go book a movie to see your tickets here!</p>
            </div>
        )}
    </div>
  );
}
