"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";

import { BookingModal } from "@/components/ui/BookingModal";
import { bookingServices, defaultBookingService } from "@/data/booking";
import { trackEvent } from "@/lib/analytics";

export type OpenBookingInput = {
  /** Service/method shown in the modal dropdown (falls back to general consultation). */
  service?: string;
  /** Optional note prefilled into the "Catatan" field. */
  notes?: string;
  /** Which CTA opened the modal — sent with the analytics event. */
  source: string;
};

type BookingContextValue = {
  openBooking: (input: OpenBookingInput) => void;
  closeBooking: () => void;
};

const BookingContext = createContext<BookingContextValue | null>(null);

type BookingState = {
  open: boolean;
  service: string;
  notes?: string;
  source: string;
  openedAt: number;
};

const initialState: BookingState = {
  open: false,
  service: defaultBookingService,
  source: "unknown",
  openedAt: 0,
};

export function BookingProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<BookingState>(initialState);

  const openBooking = useCallback((input: OpenBookingInput) => {
    const service =
      input.service && bookingServices.includes(input.service)
        ? input.service
        : defaultBookingService;

    trackEvent("cta_booking_click", {
      section_source: input.source,
      service,
    });

    setState({
      open: true,
      service,
      notes: input.notes,
      source: input.source,
      openedAt: Date.now(),
    });
  }, []);

  const closeBooking = useCallback(() => {
    setState((current) => ({ ...current, open: false }));
  }, []);

  const value = useMemo(
    () => ({ openBooking, closeBooking }),
    [openBooking, closeBooking],
  );

  return (
    <BookingContext.Provider value={value}>
      {children}
      {/* BookingModal mounts fresh on every open, so form/success state resets. */}
      {state.open ? (
        <BookingModal
          key={`${state.source}:${state.service}:${state.openedAt}`}
          open
          onClose={closeBooking}
          defaultService={state.service}
          defaultNotes={state.notes}
          source={state.source}
        />
      ) : null}
    </BookingContext.Provider>
  );
}

export function useBooking(): BookingContextValue {
  const context = useContext(BookingContext);
  if (!context) {
    throw new Error("useBooking harus dipakai di dalam BookingProvider.");
  }
  return context;
}
