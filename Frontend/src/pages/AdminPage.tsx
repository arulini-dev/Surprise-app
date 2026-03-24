import { useState } from "react";
import { motion } from "framer-motion";
import { Search, Filter, Eye, CheckCircle, XCircle, Clock, BarChart3, Users, Calendar, DollarSign } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { mockBookings, formatPrice } from "@/lib/data";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import type { Booking } from "@/lib/data";

const statusConfig = {
  pending: { label: "Pending", color: "bg-yellow-100 text-yellow-800 border-yellow-200" },
  confirmed: { label: "Confirmed", color: "bg-blue-100 text-blue-800 border-blue-200" },
  completed: { label: "Completed", color: "bg-green-100 text-green-800 border-green-200" },
  cancelled: { label: "Cancelled", color: "bg-red-100 text-red-800 border-red-200" },
};

export default function AdminPage() {
  const [bookings, setBookings] = useState<Booking[]>(mockBookings);
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState<string>("all");

  const filteredBookings = bookings.filter((b) => {
    const matchSearch =
      b.customerName.toLowerCase().includes(search.toLowerCase()) ||
      b.id.toLowerCase().includes(search.toLowerCase());
    const matchStatus = filterStatus === "all" || b.status === filterStatus;
    return matchSearch && matchStatus;
  });

  const totalRevenue = bookings.reduce((sum, b) => sum + b.totalPrice, 0);
  const confirmedCount = bookings.filter((b) => b.status === "confirmed").length;
  const pendingCount = bookings.filter((b) => b.status === "pending").length;

  const updateStatus = (id: string, status: Booking["status"]) => {
    setBookings((prev) =>
      prev.map((b) => (b.id === id ? { ...b, status } : b))
    );
  };

  const stats = [
    { label: "Total Bookings", value: bookings.length, icon: <Calendar className="h-5 w-5" />, color: "text-secondary" },
    { label: "Revenue", value: formatPrice(totalRevenue), icon: <DollarSign className="h-5 w-5" />, color: "text-green-600" },
    { label: "Confirmed", value: confirmedCount, icon: <CheckCircle className="h-5 w-5" />, color: "text-blue-600" },
    { label: "Pending", value: pendingCount, icon: <Clock className="h-5 w-5" />, color: "text-yellow-600" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="pt-24 pb-20">
        <div className="container mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-2">Admin Dashboard</h1>
            <p className="text-muted-foreground mb-8">Manage bookings, track revenue, and monitor events</p>
          </motion.div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {stats.map((stat) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-card rounded-xl border border-border p-5 shadow-soft"
              >
                <div className={`${stat.color} mb-2`}>{stat.icon}</div>
                <div className="text-2xl font-bold text-card-foreground">{stat.value}</div>
                <div className="text-xs text-muted-foreground">{stat.label}</div>
              </motion.div>
            ))}
          </div>

          {/* Filters */}
          <div className="flex flex-col sm:flex-row gap-3 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by name or booking ID..."
                className="pl-10 h-11"
              />
            </div>
            <div className="flex gap-2">
              {["all", "pending", "confirmed", "completed", "cancelled"].map((s) => (
                <button
                  key={s}
                  onClick={() => setFilterStatus(s)}
                  className={`px-4 py-2 rounded-lg text-xs font-medium capitalize transition-all ${
                    filterStatus === s
                      ? "bg-secondary text-secondary-foreground"
                      : "bg-muted text-muted-foreground hover:bg-muted/80"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          {/* Bookings table */}
          <div className="bg-card rounded-xl border border-border shadow-soft overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border bg-muted/50">
                    <th className="text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider px-5 py-3">ID</th>
                    <th className="text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider px-5 py-3">Customer</th>
                    <th className="text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider px-5 py-3 hidden md:table-cell">Event</th>
                    <th className="text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider px-5 py-3 hidden lg:table-cell">Date</th>
                    <th className="text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider px-5 py-3">Total</th>
                    <th className="text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider px-5 py-3">Status</th>
                    <th className="text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider px-5 py-3">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredBookings.map((booking) => (
                    <tr key={booking.id} className="border-b border-border last:border-0 hover:bg-muted/30 transition-colors">
                      <td className="px-5 py-4 text-sm font-mono text-card-foreground">{booking.id}</td>
                      <td className="px-5 py-4">
                        <div className="text-sm font-medium text-card-foreground">{booking.customerName}</div>
                        <div className="text-xs text-muted-foreground">{booking.email}</div>
                      </td>
                      <td className="px-5 py-4 hidden md:table-cell">
                        <div className="text-sm text-card-foreground">{booking.packageName}</div>
                        <div className="text-xs text-muted-foreground">{booking.eventCategory}</div>
                      </td>
                      <td className="px-5 py-4 hidden lg:table-cell">
                        <div className="text-sm text-card-foreground">{booking.date}</div>
                        <div className="text-xs text-muted-foreground">{booking.timeSlot}</div>
                      </td>
                      <td className="px-5 py-4 text-sm font-semibold text-secondary">{formatPrice(booking.totalPrice)}</td>
                      <td className="px-5 py-4">
                        <span className={`inline-block px-2.5 py-1 rounded-full text-xs font-medium border ${statusConfig[booking.status].color}`}>
                          {statusConfig[booking.status].label}
                        </span>
                      </td>
                      <td className="px-5 py-4">
                        <div className="flex gap-1">
                          {booking.status === "pending" && (
                            <>
                              <Button size="sm" variant="ghost" onClick={() => updateStatus(booking.id, "confirmed")} className="h-8 text-green-600 hover:text-green-700 hover:bg-green-50">
                                <CheckCircle className="h-4 w-4" />
                              </Button>
                              <Button size="sm" variant="ghost" onClick={() => updateStatus(booking.id, "cancelled")} className="h-8 text-destructive hover:text-destructive/80 hover:bg-red-50">
                                <XCircle className="h-4 w-4" />
                              </Button>
                            </>
                          )}
                          {booking.status === "confirmed" && (
                            <Button size="sm" variant="ghost" onClick={() => updateStatus(booking.id, "completed")} className="h-8 text-blue-600 hover:text-blue-700 hover:bg-blue-50">
                              <CheckCircle className="h-4 w-4 mr-1" /> Complete
                            </Button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                  {filteredBookings.length === 0 && (
                    <tr>
                      <td colSpan={7} className="px-5 py-12 text-center text-muted-foreground">
                        No bookings found
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
