"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useAppStore } from "@/lib/store";
import {
  X,
  CreditCard,
  CheckCircle2,
  Lock,
  Sparkles,
  Zap,
  Crown,
  ShieldCheck,
  ArrowRight,
  Loader2,
} from "lucide-react";

const PLANS = [
  {
    id: "Spark Plus",
    name: "Spark Plus",
    price: "$4.99",
    billing: "billed monthly",
    icon: Zap,
    color: "from-blue-500 to-cyan-500",
    badgeColor: "bg-blue-500/20 text-blue-300 border-blue-500/30",
    features: ["Unlimited Likes", "Rewind last swipe", "5 Super Likes per day"],
  },
  {
    id: "Spark Premium",
    name: "Spark Premium",
    price: "$9.99",
    billing: "billed monthly",
    popular: true,
    icon: Sparkles,
    color: "from-rose-500 to-pink-500",
    badgeColor: "bg-rose-500/20 text-rose-300 border-rose-500/30",
    features: [
      "Everything in Plus",
      "See who liked your profile",
      "Priority Likes in feed",
      "1 Free Boost per week",
    ],
  },
  {
    id: "Spark Gold",
    name: "Spark Gold",
    price: "$19.99",
    billing: "billed monthly",
    icon: Crown,
    color: "from-amber-400 to-yellow-600",
    badgeColor: "bg-amber-500/20 text-amber-300 border-amber-500/30",
    features: [
      "Everything in Premium",
      "Passport to swipe anywhere",
      "VIP Profile badge",
      "Direct Messaging before match",
    ],
  },
];

export default function PaymentModal() {
  const { isPaymentModalOpen, selectedPlanForCheckout, closePaymentModal, activatePlan } =
    useAppStore();

  const [selectedPlanId, setSelectedPlanId] = useState<string>(
    selectedPlanForCheckout || "Spark Premium"
  );
  const [step, setStep] = useState<"SELECT" | "CARD" | "PROCESSING" | "SUCCESS">("SELECT");

  // Form states
  const [cardNumber, setCardNumber] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvc, setCardCvc] = useState("");
  const [cardName, setCardName] = useState("");

  const selectedPlan = PLANS.find((p) => p.id === selectedPlanId) || PLANS[1];

  const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value.replace(/\D/g, "").slice(0, 16);
    const formatted = val.replace(/(\d{4})/g, "$1 ").trim();
    setCardNumber(formatted);
  };

  const handleExpiryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value.replace(/\D/g, "").slice(0, 4);
    if (val.length >= 3) {
      setCardExpiry(`${val.slice(0, 2)}/${val.slice(2)}`);
    } else {
      setCardExpiry(val);
    }
  };

  const handleProcessPayment = (e: React.FormEvent) => {
    e.preventDefault();
    setStep("PROCESSING");
    setTimeout(() => {
      setStep("SUCCESS");
      activatePlan(selectedPlan.name);
    }, 1800);
  };

  const handleReset = () => {
    setStep("SELECT");
    closePaymentModal();
  };

  return (
    <AnimatePresence>
      {isPaymentModalOpen && (
        <motion.div
          key="payment-modal-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 z-50 flex flex-col bg-[#0b0b0f]/95 backdrop-blur-md overflow-hidden"
        >
          {/* Header */}
          <div className="flex items-center justify-between px-5 pt-4 pb-2 border-b border-white/10 shrink-0">
            <div className="flex items-center gap-2">
              <ShieldCheck className="text-rose-400" size={20} />
              <span className="text-white font-bold text-sm">Spark Checkout</span>
            </div>
            <button
              onClick={handleReset}
              className="text-white/40 hover:text-white transition-colors p-1"
            >
              <X size={22} />
            </button>
          </div>

          {/* Body Content */}
          <div className="flex-1 overflow-y-auto px-5 py-4 scrollbar-none">
            {step === "SELECT" && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="flex flex-col gap-4"
              >
                <div className="text-center my-2">
                  <h2 className="text-2xl font-black text-white">Upgrade Your Spark</h2>
                  <p className="text-white/50 text-xs mt-1">
                    Get 3x more matches and unlock exclusive features
                  </p>
                </div>

                {/* Plan Cards */}
                <div className="flex flex-col gap-3">
                  {PLANS.map((plan) => {
                    const Icon = plan.icon;
                    const isSelected = selectedPlanId === plan.id;
                    return (
                      <div
                        key={plan.id}
                        onClick={() => setSelectedPlanId(plan.id)}
                        className={`relative cursor-pointer rounded-2xl p-4 transition-all border ${
                          isSelected
                            ? "bg-white/10 border-rose-500 shadow-[0_0_20px_rgba(244,63,94,0.2)]"
                            : "bg-white/5 border-white/10 hover:bg-white/8"
                        }`}
                      >
                        {plan.popular && (
                          <span className="absolute -top-2.5 right-4 bg-gradient-to-r from-rose-500 to-pink-500 text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full shadow-md">
                            Most Popular
                          </span>
                        )}

                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center gap-2.5">
                            <div
                              className={`w-9 h-9 rounded-xl flex items-center justify-center bg-gradient-to-br ${plan.color} text-white shadow-md`}
                            >
                              <Icon size={18} />
                            </div>
                            <div>
                              <h3 className="text-white font-bold text-base leading-tight">
                                {plan.name}
                              </h3>
                              <span className="text-white/40 text-xs">{plan.billing}</span>
                            </div>
                          </div>
                          <div className="text-right">
                            <span className="text-white text-xl font-extrabold">{plan.price}</span>
                          </div>
                        </div>

                        <div className="flex flex-col gap-1 mt-3 pt-3 border-t border-white/5">
                          {plan.features.map((feat) => (
                            <div
                              key={feat}
                              className="flex items-center gap-2 text-white/70 text-xs"
                            >
                              <CheckCircle2 size={13} className="text-rose-400 shrink-0" />
                              <span>{feat}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>

                <button
                  onClick={() => setStep("CARD")}
                  className="w-full py-4 rounded-2xl bg-gradient-to-r from-rose-500 via-pink-500 to-purple-500 text-white font-bold text-sm shadow-lg shadow-rose-500/30 flex items-center justify-center gap-2 active:scale-98 transition-transform mt-2"
                >
                  Continue with {selectedPlan.name}
                  <ArrowRight size={16} />
                </button>
              </motion.div>
            )}

            {step === "CARD" && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0 }}
                className="flex flex-col gap-4"
              >
                <button
                  onClick={() => setStep("SELECT")}
                  className="text-white/40 text-xs flex items-center gap-1 hover:text-white"
                >
                  ← Back to plans
                </button>

                {/* Selected Plan Summary Banner */}
                <div className="bg-white/5 rounded-2xl p-3.5 border border-white/10 flex items-center justify-between">
                  <div>
                    <span className="text-white/40 text-xs block">Selected Plan</span>
                    <span className="text-white font-bold text-sm">{selectedPlan.name}</span>
                  </div>
                  <span className="text-rose-400 font-extrabold text-lg">
                    {selectedPlan.price}
                  </span>
                </div>

                {/* Simulated Credit Card Graphic */}
                <div className="relative h-40 rounded-2xl bg-gradient-to-br from-neutral-800 via-zinc-900 to-neutral-950 p-4 border border-white/15 shadow-xl overflow-hidden flex flex-col justify-between">
                  <div className="absolute -right-8 -top-8 w-32 h-32 rounded-full bg-rose-500/10 blur-2xl pointer-events-none" />
                  <div className="flex justify-between items-center z-10">
                    <span className="text-white/60 font-semibold text-xs tracking-widest uppercase">
                      SPARK CARD
                    </span>
                    <CreditCard size={20} className="text-rose-400" />
                  </div>
                  <div className="z-10">
                    <div className="text-white font-mono tracking-wider text-base">
                      {cardNumber || "•••• •••• •••• ••••"}
                    </div>
                  </div>
                  <div className="flex justify-between items-end z-10 text-xs">
                    <div>
                      <span className="text-white/30 text-[9px] uppercase block">Cardholder</span>
                      <span className="text-white/80 font-medium uppercase truncate block max-w-[140px]">
                        {cardName || "ALEX RIVERA"}
                      </span>
                    </div>
                    <div>
                      <span className="text-white/30 text-[9px] uppercase block">Expires</span>
                      <span className="text-white/80 font-mono">{cardExpiry || "MM/YY"}</span>
                    </div>
                  </div>
                </div>

                {/* Form Inputs */}
                <form onSubmit={handleProcessPayment} className="flex flex-col gap-3 mt-1">
                  <div>
                    <label className="text-white/50 text-xs block mb-1 font-medium">
                      Card Number
                    </label>
                    <div className="relative">
                      <input
                        type="text"
                        required
                        placeholder="4532 1234 5678 9012"
                        value={cardNumber}
                        onChange={handleCardNumberChange}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-3.5 py-2.5 text-white text-sm placeholder-white/20 outline-none focus:border-rose-500 transition-colors"
                      />
                      <Lock
                        size={14}
                        className="absolute right-3.5 top-3 text-white/30"
                      />
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <div className="flex-1">
                      <label className="text-white/50 text-xs block mb-1 font-medium">
                        Expires
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="MM/YY"
                        value={cardExpiry}
                        onChange={handleExpiryChange}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-3.5 py-2.5 text-white text-sm placeholder-white/20 outline-none focus:border-rose-500 transition-colors"
                      />
                    </div>
                    <div className="w-28">
                      <label className="text-white/50 text-xs block mb-1 font-medium">CVV</label>
                      <input
                        type="password"
                        required
                        maxLength={4}
                        placeholder="123"
                        value={cardCvc}
                        onChange={(e) => setCardCvc(e.target.value.replace(/\D/g, ""))}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-3.5 py-2.5 text-white text-sm placeholder-white/20 outline-none focus:border-rose-500 transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-white/50 text-xs block mb-1 font-medium">
                      Cardholder Name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Alex Rivera"
                      value={cardName}
                      onChange={(e) => setCardName(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-3.5 py-2.5 text-white text-sm placeholder-white/20 outline-none focus:border-rose-500 transition-colors"
                    />
                  </div>

                  <div className="flex items-center justify-center gap-2 text-white/30 text-[11px] mt-1">
                    <Lock size={12} />
                    <span>256-Bit Encrypted Secure Checkout</span>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 rounded-2xl bg-gradient-to-r from-rose-500 to-pink-600 text-white font-bold text-sm shadow-lg shadow-rose-500/30 flex items-center justify-center gap-2 active:scale-98 transition-transform mt-2"
                  >
                    Pay {selectedPlan.price}
                  </button>
                </form>
              </motion.div>
            )}

            {step === "PROCESSING" && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="h-full flex flex-col items-center justify-center text-center py-16 gap-4"
              >
                <div className="relative">
                  <div className="w-16 h-16 rounded-full bg-rose-500/20 flex items-center justify-center">
                    <Loader2 size={32} className="text-rose-400 animate-spin" />
                  </div>
                </div>
                <div>
                  <h3 className="text-white font-bold text-lg">Processing Payment</h3>
                  <p className="text-white/40 text-xs mt-1">
                    Encrypting card details with bank server...
                  </p>
                </div>
              </motion.div>
            )}

            {step === "SUCCESS" && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="h-full flex flex-col items-center justify-center text-center py-12 gap-5"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", bounce: 0.5 }}
                  className="w-20 h-20 rounded-full bg-gradient-to-tr from-emerald-500 to-teal-400 flex items-center justify-center text-white shadow-[0_0_30px_rgba(16,185,129,0.4)]"
                >
                  <CheckCircle2 size={40} />
                </motion.div>

                <div>
                  <span className="text-emerald-400 font-semibold text-xs tracking-widest uppercase">
                    Payment Successful
                  </span>
                  <h2 className="text-3xl font-black text-white mt-1">Welcome to {selectedPlan.name}!</h2>
                  <p className="text-white/50 text-xs mt-2 max-w-[240px] mx-auto">
                    Your account has been upgraded. Enjoy unlimited swipes and premium perks.
                  </p>
                </div>

                <button
                  onClick={handleReset}
                  className="w-full max-w-[240px] py-3.5 rounded-2xl bg-white/10 hover:bg-white/15 text-white font-bold text-sm border border-white/15 transition-colors"
                >
                  Start Swiping
                </button>
              </motion.div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
