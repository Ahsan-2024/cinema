import { useState } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

interface SeatMapProps {
  bookedSeats: string[];
  selectedSeats: string[];
  onSeatSelect: (seat: string) => void;
  price: number;
}

// 8 rows x 10 cols grid for demo
const ROWS = 8;
const COLS = 10;
const ROW_LABELS = "ABCDEFGH".split("");

export function SeatMap({ bookedSeats, selectedSeats, onSeatSelect, price }: SeatMapProps) {
  const renderSeat = (row: number, col: number) => {
    const seatId = `${ROW_LABELS[row]}${col + 1}`;
    const isBooked = bookedSeats.includes(seatId);
    const isSelected = selectedSeats.includes(seatId);

    return (
      <button
        key={seatId}
        disabled={isBooked}
        onClick={() => onSeatSelect(seatId)}
        className={cn(
          "w-8 h-8 sm:w-10 sm:h-10 m-1 rounded-t-lg transition-all duration-200 relative group",
          isBooked 
            ? "bg-muted cursor-not-allowed opacity-30" 
            : isSelected
              ? "bg-primary shadow-lg shadow-primary/30 transform scale-110 z-10 text-white"
              : "bg-secondary hover:bg-primary/50 text-transparent hover:text-white/70"
        )}
      >
        <span className={cn(
          "absolute inset-0 flex items-center justify-center text-xs font-medium",
          !isSelected && !isBooked && "opacity-0 group-hover:opacity-100"
        )}>
          {seatId}
        </span>
      </button>
    );
  };

  return (
    <div className="w-full max-w-3xl mx-auto p-6 bg-card rounded-2xl border border-white/5 shadow-2xl">
      {/* Screen */}
      <div className="mb-12 relative">
        <div className="h-2 w-full bg-gradient-to-r from-transparent via-primary/50 to-transparent rounded-full shadow-[0_4px_20px_rgba(225,29,72,0.5)]" />
        <p className="text-center text-xs text-muted-foreground mt-4 uppercase tracking-widest">Screen</p>
      </div>

      {/* Seats Grid */}
      <div className="flex flex-col items-center gap-2 overflow-x-auto pb-4">
        {Array.from({ length: ROWS }).map((_, row) => (
          <div key={row} className="flex items-center gap-2">
            <span className="w-6 text-center text-xs text-muted-foreground font-mono">{ROW_LABELS[row]}</span>
            <div className="flex">
              {Array.from({ length: COLS }).map((_, col) => {
                // Add a gap for the aisle
                return (
                  <div key={col} className={cn("flex", col === 4 && "mr-8")}>
                    {renderSeat(row, col)}
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* Legend */}
      <div className="mt-8 flex items-center justify-center gap-6 text-sm">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded bg-secondary" />
          <span className="text-muted-foreground">Available</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded bg-primary shadow-sm shadow-primary/50" />
          <span className="text-foreground font-medium">Selected</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded bg-muted opacity-30" />
          <span className="text-muted-foreground">Booked</span>
        </div>
      </div>
      
      <div className="mt-6 pt-6 border-t border-white/5 flex justify-between items-center">
        <div>
          <p className="text-sm text-muted-foreground">Price per ticket</p>
          <p className="text-xl font-bold font-display">${(price / 100).toFixed(2)}</p>
        </div>
        <div className="text-right">
            <p className="text-sm text-muted-foreground">Total</p>
            <p className="text-2xl font-bold font-display text-primary">
                ${((price * selectedSeats.length) / 100).toFixed(2)}
            </p>
        </div>
      </div>
    </div>
  );
}
