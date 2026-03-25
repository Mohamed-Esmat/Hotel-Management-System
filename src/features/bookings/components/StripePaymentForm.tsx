import { useState } from "react";
import { useStripe, useElements, CardElement } from "@stripe/react-stripe-js";
import { useMutation } from "@tanstack/react-query";
import { CreditCard } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { bookingsApi } from "@/features/bookings/api/bookingsApi";
import { toast } from "sonner";

const CARD_ELEMENT_OPTIONS = {
  style: {
    base: {
      fontSize: "16px",
      color: "#424770",
      "::placeholder": {
        color: "#aab7c4",
      },
      fontFamily:
        'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    },
    invalid: {
      color: "#9e2146",
    },
  },
  hidePostalCode: true,
};

interface StripePaymentFormProps {
  bookingId: string;
  totalAmount: number;
  onPaymentSuccess: () => void;
}

export function StripePaymentForm({
  bookingId,
  totalAmount,
  onPaymentSuccess,
}: StripePaymentFormProps) {
  const stripe = useStripe();
  const elements = useElements();
  const [isProcessing, setIsProcessing] = useState(false);

  const payBookingMutation = useMutation({
    mutationFn: (data: { bookingId: string; token: string }) =>
      bookingsApi.payBooking(data.bookingId, { token: data.token }),
    onSuccess: () => {
      toast.success("Payment successful!");
      onPaymentSuccess();
    },
    onError: (error: any) => {
      toast.error(
        error.response?.data?.message || "Payment failed. Please try again.",
      );
      setIsProcessing(false);
    },
  });

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();

    if (!stripe || !elements) {
      return;
    }

    setIsProcessing(true);

    const cardElement = elements.getElement(CardElement);

    if (!cardElement) {
      setIsProcessing(false);
      return;
    }

    // Create payment method
    const { error, paymentMethod: _paymentMethod } = await stripe.createPaymentMethod({
      type: "card",
      card: cardElement,
    });

    if (error) {
      toast.error(error.message || "Failed to create payment method");
      setIsProcessing(false);
      return;
    }

    // Create token for backend
    const { error: tokenError, token } = await stripe.createToken(cardElement);

    if (tokenError) {
      toast.error(tokenError.message || "Failed to create payment token");
      setIsProcessing(false);
      return;
    }

    if (token) {
      // Send payment to backend
      payBookingMutation.mutate({
        bookingId,
        token: token.id,
      });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <Label className="text-sm font-medium text-[#1A1A1A] mb-2 block">
          <CreditCard className="inline h-4 w-4 mr-1" />
          Card Details
        </Label>
        <div className="p-4 border border-gray-200 rounded-lg bg-[#F7F7F7]">
          <CardElement options={CARD_ELEMENT_OPTIONS} />
        </div>
      </div>

      <div className="bg-[#F7F7F7] rounded-lg p-4 space-y-2">
        <div className="flex justify-between text-sm">
          <span className="text-[#B0B0B0]">Amount</span>
          <span className="text-[#1A1A1A] font-medium">
            ${totalAmount.toFixed(2)}
          </span>
        </div>
        <div className="border-t pt-2">
          <div className="flex justify-between font-semibold">
            <span className="text-[#1A1A1A]">Total</span>
            <span className="text-[#4461F2]">${totalAmount.toFixed(2)}</span>
          </div>
        </div>
      </div>

      <Button
        type="submit"
        disabled={!stripe || isProcessing || payBookingMutation.isPending}
        className="w-full h-12 bg-[#4461F2] hover:bg-[#3651E2] text-white font-semibold"
      >
        {isProcessing || payBookingMutation.isPending
          ? "Processing Payment..."
          : `Pay $${totalAmount.toFixed(2)}`}
      </Button>

      <p className="text-xs text-[#B0B0B0] text-center">
        Your payment is secured by Stripe. We do not store your card
        information.
      </p>
    </form>
  );
}
