import { useState, useMemo } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { format } from "date-fns";
import { Check, Plus, Minus, CalendarIcon, ArrowLeft, ArrowRight, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import { eventPackages, eventCategories, addOns, timeSlots, formatPrice } from "@/lib/data";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useToast } from "@/hooks/use-toast";

export default function BookingPage() {
  const { packageId } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();

  const pkg = eventPackages.find((p) => p.id === packageId);
  const category = pkg ? eventCategories.find((c) => c.id === pkg.categoryId) : null;

  const [step, setStep] = useState(1);
  const [selectedAddOns, setSelectedAddOns] = useState<string[]>([]);
  const [selectedDate, setSelectedDate] = useState<Date>();
  const [selectedSlot, setSelectedSlot] = useState<string>("");
  const [form, setForm] = useState({ name: "", email: "", phone: "" });

  const toggleAddOn = (id: string) => {
    setSelectedAddOns((prev) =>
      prev.includes(id) ? prev.filter((a) => a !== id) : [...prev, id]
    );
  };

  const addOnTotal = useMemo(
    () => selectedAddOns.reduce((sum, id) => sum + (addOns.find((a) => a.id === id)?.price || 0), 0),
    [selectedAddOns]
  );

  const totalPrice = (pkg?.basePrice || 0) + addOnTotal;

  if (!pkg || !category) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h2 className="font-display text-2xl font-bold text-foreground mb-4">Package not found</h2>
          <Button onClick={() => navigate("/events")} className="bg-secondary text-secondary-foreground">
            Browse Events
          </Button>
        </div>
      </div>
    );
  }

  const canProceed = () => {
    if (step === 1) return true;
    if (step === 2) return !!selectedDate && !!selectedSlot;
    if (step === 3) return form.name && form.email && form.phone;
    return false;
  };

  const handleConfirm = () => {
    toast({
      title: "🎉 Booking Confirmed!",
      description: `Your ${pkg.name} has been booked for ${selectedDate ? format(selectedDate, "PPP") : ""} at ${timeSlots.find((s) => s.id === selectedSlot)?.time}. Total: ${formatPrice(totalPrice)}`,
    });
    setStep(4);
  };

  // Group add-ons by category
  const addOnsByCategory = addOns.reduce((acc, addon) => {
    if (!acc[addon.category]) acc[addon.category] = [];
    acc[addon.category].push(addon);
    return acc;
  }, {} as Record<string, typeof addOns>);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="pt-24 pb-20">
        <div className="container mx-auto px-4 max-w-5xl">
          {/* Back button */}
          <Button
            variant="ghost"
            onClick={() => (step > 1 && step < 4 ? setStep(step - 1) : navigate("/events"))}
            className="mb-6 text-muted-foreground"
          >
            <ArrowLeft className="mr-2 h-4 w-4" /> Back
          </Button>

          {/* Progress */}
          {step < 4 && (
            <div className="flex items-center justify-center gap-2 mb-10">
              {[1, 2, 3].map((s) => (
                <div key={s} className="flex items-center gap-2">
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-all ${
                      s <= step
                        ? "bg-secondary text-secondary-foreground"
                        : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {s < step ? <Check className="h-4 w-4" /> : s}
                  </div>
                  {s < 3 && (
                    <div className={`w-16 h-0.5 ${s < step ? "bg-secondary" : "bg-muted"}`} />
                  )}
                </div>
              ))}
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main content */}
            <div className="lg:col-span-2">
              {/* Step 1: Add-ons */}
              {step === 1 && (
                <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
                  <h2 className="font-display text-2xl font-bold text-foreground mb-2">Customize Your Package</h2>
                  <p className="text-muted-foreground mb-6">Enhance your {pkg.name} with these add-ons</p>

                  {Object.entries(addOnsByCategory).map(([cat, items]) => (
                    <div key={cat} className="mb-6">
                      <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3">{cat}</h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {items.map((addon) => {
                          const selected = selectedAddOns.includes(addon.id);
                          return (
                            <button
                              key={addon.id}
                              onClick={() => toggleAddOn(addon.id)}
                              className={`flex items-start gap-3 p-4 rounded-lg border text-left transition-all ${
                                selected
                                  ? "border-secondary bg-secondary/5 shadow-gold"
                                  : "border-border bg-card hover:border-secondary/50"
                              }`}
                            >
                              <span className="text-2xl">{addon.icon}</span>
                              <div className="flex-1 min-w-0">
                                <div className="font-medium text-card-foreground text-sm">{addon.name}</div>
                                <div className="text-xs text-muted-foreground">{addon.description}</div>
                                <div className="text-sm font-semibold text-secondary mt-1">+{formatPrice(addon.price)}</div>
                              </div>
                              <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 mt-0.5 ${
                                selected ? "border-secondary bg-secondary" : "border-muted"
                              }`}>
                                {selected && <Check className="h-3 w-3 text-secondary-foreground" />}
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </motion.div>
              )}

              {/* Step 2: Date & Time */}
              {step === 2 && (
                <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
                  <h2 className="font-display text-2xl font-bold text-foreground mb-2">Select Date & Time</h2>
                  <p className="text-muted-foreground mb-6">Choose your preferred slot for the celebration</p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div>
                      <Label className="text-sm font-medium text-foreground mb-3 block">Select Date</Label>
                      <Popover>
                        <PopoverTrigger asChild>
                          <Button
                            variant="outline"
                            className={cn(
                              "w-full justify-start text-left font-normal h-12",
                              !selectedDate && "text-muted-foreground"
                            )}
                          >
                            <CalendarIcon className="mr-2 h-4 w-4" />
                            {selectedDate ? format(selectedDate, "PPP") : "Pick a date"}
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0" align="start">
                          <Calendar
                            mode="single"
                            selected={selectedDate}
                            onSelect={setSelectedDate}
                            disabled={(date) => date < new Date()}
                            className={cn("p-3 pointer-events-auto")}
                          />
                        </PopoverContent>
                      </Popover>
                    </div>

                    <div>
                      <Label className="text-sm font-medium text-foreground mb-3 block">Select Time Slot</Label>
                      <div className="grid grid-cols-1 gap-2">
                        {timeSlots.map((slot) => (
                          <button
                            key={slot.id}
                            disabled={!slot.available}
                            onClick={() => setSelectedSlot(slot.id)}
                            className={`px-4 py-3 rounded-lg border text-sm font-medium transition-all ${
                              !slot.available
                                ? "opacity-40 cursor-not-allowed bg-muted border-border text-muted-foreground"
                                : selectedSlot === slot.id
                                ? "border-secondary bg-secondary/5 text-foreground shadow-gold"
                                : "border-border bg-card text-card-foreground hover:border-secondary/50"
                            }`}
                          >
                            {slot.time} {!slot.available && "(Booked)"}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Step 3: Contact details */}
              {step === 3 && (
                <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
                  <h2 className="font-display text-2xl font-bold text-foreground mb-2">Your Details</h2>
                  <p className="text-muted-foreground mb-6">We'll send booking confirmation to your email</p>

                  <div className="space-y-5 max-w-md">
                    <div>
                      <Label htmlFor="name">Full Name</Label>
                      <Input id="name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="John Doe" className="mt-1.5 h-12" />
                    </div>
                    <div>
                      <Label htmlFor="email">Email Address</Label>
                      <Input id="email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="john@example.com" className="mt-1.5 h-12" />
                    </div>
                    <div>
                      <Label htmlFor="phone">Phone Number</Label>
                      <Input id="phone" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="+91 98765 43210" className="mt-1.5 h-12" />
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Step 4: Confirmation */}
              {step === 4 && (
                <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-12">
                  <div className="w-20 h-20 rounded-full bg-secondary/10 flex items-center justify-center mx-auto mb-6">
                    <ShieldCheck className="h-10 w-10 text-secondary" />
                  </div>
                  <h2 className="font-display text-3xl font-bold text-foreground mb-3">Booking Confirmed! 🎉</h2>
                  <p className="text-muted-foreground max-w-md mx-auto mb-2">
                    Your <strong>{pkg.name}</strong> has been successfully booked.
                  </p>
                  <p className="text-sm text-muted-foreground mb-6">
                    📅 {selectedDate && format(selectedDate, "PPP")} • {timeSlots.find((s) => s.id === selectedSlot)?.time}
                  </p>
                  <p className="text-sm text-muted-foreground mb-8">
                    A confirmation email has been sent to <strong>{form.email}</strong>
                  </p>
                  <div className="flex gap-4 justify-center">
                    <Button onClick={() => navigate("/")} className="bg-secondary text-secondary-foreground hover:bg-secondary/90">
                      Back to Home
                    </Button>
                    <Button onClick={() => navigate("/events")} variant="outline">
                      Browse More Events
                    </Button>
                  </div>
                </motion.div>
              )}
            </div>

            {/* Sidebar: Price summary */}
            {step < 4 && (
              <div className="lg:col-span-1">
                <div className="bg-card rounded-xl border border-border p-6 shadow-soft sticky top-24">
                  <div className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-1">{category.title}</div>
                  <h3 className="font-display text-lg font-bold text-card-foreground mb-4">{pkg.name}</h3>

                  <div className="space-y-2 mb-4">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Base package</span>
                      <span className="text-card-foreground font-medium">{formatPrice(pkg.basePrice)}</span>
                    </div>
                    {selectedAddOns.map((id) => {
                      const addon = addOns.find((a) => a.id === id);
                      return addon ? (
                        <div key={id} className="flex justify-between text-sm">
                          <span className="text-muted-foreground">{addon.icon} {addon.name}</span>
                          <span className="text-card-foreground font-medium">+{formatPrice(addon.price)}</span>
                        </div>
                      ) : null;
                    })}
                  </div>

                  <div className="border-t border-border pt-3 mt-3">
                    <div className="flex justify-between font-bold">
                      <span className="text-card-foreground">Total</span>
                      <span className="text-secondary text-xl">{formatPrice(totalPrice)}</span>
                    </div>
                  </div>

                  <Button
                    onClick={() => (step === 3 ? handleConfirm() : setStep(step + 1))}
                    disabled={!canProceed()}
                    className="w-full mt-5 bg-secondary text-secondary-foreground hover:bg-secondary/90 shadow-gold"
                  >
                    {step === 3 ? "Confirm Booking" : "Continue"} <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>

                  {selectedDate && (
                    <p className="text-xs text-muted-foreground text-center mt-3">
                      📅 {format(selectedDate, "PPP")} {selectedSlot && `• ${timeSlots.find((s) => s.id === selectedSlot)?.time}`}
                    </p>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
