import { useState } from "react";
import { useRoute, useLocation } from "wouter";
import { useShowtime } from "@/hooks/use-movies";
import { SeatMap } from "@/components/SeatMap";
import { Loader2, ArrowLeft, Calendar, MapPin, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { format } from "date-fns";
import { useCreateBooking } from "@/hooks/use-bookings";
import { useAuth } from "@/hooks/use-auth";

export default function BookingPage() {
  const [, params] = useRoute("/book/:showtimeId");
  const [, setLocation] = useLocation();
  const showtimeId = params ? parseInt(params.showtimeId) : 0;
  
  const { data: showtime, isLoading } = useShowtime(showtimeId);
  const createBooking = useCreateBooking();
  const { user } = useAuth();
  const { toast } = useToast();

  const [selectedSeats, setSelectedSeats] = useState<string[]>([]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Loader2 className="w-10 h-10 animate-spin text-primary" />
      </div>
    );
  }

  if (!showtime) {
    return <div className="text-center py-20">Showtime not found</div>;
  }

  const handleSeatSelect = (seat: string) => {
    setSelectedSeats(prev => 
      prev.includes(seat) 
        ? prev.filter(s => s !== seat)
        : [...prev, seat]
    );
  };

  const handleProceed = async () => {
    if (!user) {
      toast({
        title: "Please sign in",
        description: "You need to be logged in to book tickets.",
        variant: "destructive",
      });
      setLocation("/auth");
      return;
    }

    if (selectedSeats.length === 0) {
      toast({
        title: "No seats selected",
        description: "Please select at least one seat to proceed.",
        variant: "destructive",
      });
      return;
    }

    // In a real app, we might go to a confirmation page first
    // Here we'll just create the booking directly
    try {
      await createBooking.mutateAsync({
        userId: user.id,
        showtimeId: showtime.id,
        seats: selectedSeats,
        totalPrice: showtime.price * selectedSeats.length,
      });
      
      toast({
        title: "Booking confirmed!",
        description: "Your tickets have been booked successfully.",
      });
      setLocation("/tickets");
    } catch (error) {
      toast({
        title: "Booking failed",
        description: error instanceof Error ? error.message : "Something went wrong",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="min-h-screen bg-background pb-20 pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
            <Button variant="ghost" size="icon" onClick={() => window.history.back()}>
                <ArrowLeft className="w-5 h-5" />
            </Button>
            <div>
                <h1 className="text-2xl font-display font-bold">Select Seats</h1>
                <p className="text-muted-foreground text-sm">Choose where you'd like to sit</p>
            </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Area - Seat Map */}
            <div className="lg:col-span-2">
                <SeatMap 
                    bookedSeats={["D4", "D5", "E4", "E5"]} // Mock booked seats
                    selectedSeats={selectedSeats}
                    onSeatSelect={handleSeatSelect}
                    price={showtime.price}
                />
            </div>

            {/* Sidebar - Summary */}
            <div className="space-y-6">
                <div className="bg-card rounded-2xl p-6 border border-white/5 sticky top-24 shadow-xl">
                    <h3 className="font-display font-bold text-lg mb-4">Booking Summary</h3>
                    
                    {/* Movie Info */}
                    <div className="flex gap-4 mb-6 pb-6 border-b border-white/5">
                        <div className="w-16 h-24 rounded bg-muted flex-shrink-0 overflow-hidden">
                             {/* Mock poster from dummy data since we don't have movie relation loaded deeply here in mock */}
                            <div className="w-full h-full bg-gray-800" />
                        </div>
                        <div>
                            <h4 className="font-bold line-clamp-1">Movie Title Placeholder</h4>
                            <div className="text-sm text-muted-foreground mt-1 space-y-1">
                                <div className="flex items-center gap-1.5">
                                    <MapPin className="w-3 h-3" />
                                    <span>Cinema Name</span>
                                </div>
                                <div className="flex items-center gap-1.5">
                                    <Calendar className="w-3 h-3" />
                                    <span>{format(new Date(showtime.startTime), "MMM d, yyyy")}</span>
                                </div>
                                <div className="flex items-center gap-1.5">
                                    <Clock className="w-3 h-3" />
                                    <span>{format(new Date(showtime.startTime), "h:mm a")}</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Seat Breakdown */}
                    <div className="space-y-3 mb-6">
                        <div className="flex justify-between text-sm">
                            <span className="text-muted-foreground">Seat Type</span>
                            <span>Standard</span>
                        </div>
                        <div className="flex justify-between text-sm">
                            <span className="text-muted-foreground">Seats</span>
                            <span className="font-mono">{selectedSeats.join(", ") || "-"}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                            <span className="text-muted-foreground">Price</span>
                            <span>${(showtime.price / 100).toFixed(2)} x {selectedSeats.length}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                            <span className="text-muted-foreground">Fees</span>
                            <span>$2.00</span>
                        </div>
                    </div>

                    <div className="pt-4 border-t border-white/5 flex justify-between items-end mb-6">
                        <span className="text-sm font-medium">Total Amount</span>
                        <span className="text-2xl font-bold font-display text-primary">
                            ${((showtime.price * selectedSeats.length + 200) / 100).toFixed(2)}
                        </span>
                    </div>

                    <Button 
                        className="w-full h-12 text-lg font-semibold shadow-lg shadow-primary/20" 
                        disabled={selectedSeats.length === 0 || createBooking.isPending}
                        onClick={handleProceed}
                    >
                        {createBooking.isPending ? (
                            <Loader2 className="w-5 h-5 animate-spin" />
                        ) : "Confirm Booking"}
                    </Button>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
}
