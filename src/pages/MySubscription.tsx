
import { useState, type ReactNode, type CSSProperties } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Check,
  Crown,
  Zap,
  Calendar,
  ShieldCheck,
  CreditCard,
  Sparkles,
  ArrowUpRight,
  Star,
  Clock,
  Gem,
} from "lucide-react";

type Billing = "Monthly" | "Yearly";
type Plan = "Basic" | "Premium";

function MySubscription() {
  const [billing, setBilling] = useState<Billing>("Monthly");
  const [plan, setPlan] = useState<Plan>("Premium");
  const [notification, setNotification] = useState("");

  const price =
    plan === "Premium"
      ? billing === "Monthly" ? 19 : 190
      : 0;

  const changePlan = (selectedPlan: Plan) => {
    if (selectedPlan === plan) return;

    setPlan(selectedPlan);
    setNotification(
      `Your plan has been changed to ${selectedPlan} (Demo).`
    );

    setTimeout(() => setNotification(""), 3000);
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 35 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.55 },
    },
  };

  return (
    <div style={styles.page}>
      <div style={styles.glowOne} />
      <div style={styles.glowTwo} />

      <div style={styles.container}>

        {/* HEADER */}
        <motion.div
          initial={{ opacity: 0, y: -25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          style={styles.header}
        >
          <div>
            <p style={styles.breadcrumb}>
              VISIONX / BILLING
            </p>

            <h1 style={styles.heading}>
              My Subscription
              <Sparkles
                size={25}
                color="#a78bfa"
                style={{ marginLeft: 12 }}
              />
            </h1>

            <p style={styles.subtitle}>
              Manage your plan, billing and premium features.
            </p>
          </div>

          <motion.div
            whileHover={{ scale: 1.05, rotate: 2 }}
            style={styles.secureBadge}
          >
            <ShieldCheck size={17} color="#34d399" />
            Secure Billing
          </motion.div>
        </motion.div>

        {/* NOTIFICATION */}
        <AnimatePresence>
          {notification && (
            <motion.div
              initial={{ opacity: 0, y: -15, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -15 }}
              style={styles.notification}
            >
              <Check size={18} />
              {notification}
            </motion.div>
          )}
        </AnimatePresence>

        {/* SUMMARY CARDS */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{
            visible: {
              transition: { staggerChildren: 0.12 },
            },
          }}
          style={styles.summaryGrid}
        >
          <SummaryCard
            icon={<Crown size={23} />}
            title="Current Plan"
            value={plan}
            color="#a78bfa"
            variants={cardVariants}
          />

          <SummaryCard
            icon={<CreditCard size={23} />}
            title="Billing Amount"
            value={`₹${price}`}
            color="#22d3ee"
            variants={cardVariants}
          />

          <SummaryCard
            icon={<ShieldCheck size={23} />}
            title="Subscription Status"
            value="Demo Active"
            color="#34d399"
            variants={cardVariants}
          />
        </motion.div>

        {/* BILLING PERIOD */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          style={styles.billingSection}
        >
          <div>
            <h2 style={styles.sectionHeading}>
              Choose Your Billing
            </h2>
            <p style={styles.mutedText}>
              Select the billing period that works for you.
            </p>
          </div>

          <div style={styles.toggleWrapper}>
            {(["Monthly", "Yearly"] as Billing[]).map((option) => (
              <motion.button
                key={option}
                whileTap={{ scale: 0.94 }}
                onClick={() => setBilling(option)}
                style={{
                  ...styles.toggleButton,
                  background:
                    billing === option
                      ? "linear-gradient(110deg,#7c3aed,#2563eb)"
                      : "transparent",
                  color: billing === option ? "#fff" : "#a69ab9",
                  boxShadow:
                    billing === option
                      ? "0 5px 20px rgba(124,58,237,0.3)"
                      : "none",
                }}
              >
                {option}

                {option === "Yearly" && (
                  <span style={styles.saveBadge}>SAVE</span>
                )}
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* PLAN CARDS */}
        <div style={styles.planGrid}>

          {/* BASIC PLAN */}
          <motion.div
            initial={{ opacity: 0, x: -35 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            whileHover={{ y: -8, borderColor: "#8b5cf6" }}
            style={{
              ...styles.planCard,
              border:
                plan === "Basic"
                  ? "1px solid #8b5cf6"
                  : "1px solid rgba(139,92,246,0.18)",
            }}
          >
            <div style={styles.planIcon}>
              <Zap size={25} color="#a78bfa" />
            </div>

            <h2 style={styles.planName}>Basic Plan</h2>

            <p style={styles.mutedText}>
              Perfect for getting started.
            </p>

            <div style={styles.priceRow}>
              <span style={styles.price}>₹0</span>
              <span style={styles.pricePeriod}>/ forever</span>
            </div>

            <div style={styles.planDivider} />

            <h4 style={styles.featureTitle}>
              What's included
            </h4>

            {[
              "Up to 3 Projects",
              "Basic Analytics",
              "Standard Support",
              "Basic AI Features",
              "Limited Cloud Storage",
            ].map((feature, index) => (
              <motion.div
                key={feature}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.07 }}
                style={styles.featureRow}
              >
                <Check size={17} color="#34d399" />
                {feature}
              </motion.div>
            ))}

            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => changePlan("Basic")}
              style={{
                ...styles.planButton,
                background:
                  plan === "Basic"
                    ? "#25334b"
                    : "rgba(139,92,246,0.13)",
                border: "1px solid #65408a",
              }}
            >
              {plan === "Basic" ? "Current Plan" : "Choose Basic"}
            </motion.button>
          </motion.div>

          {/* PREMIUM PLAN */}
          <motion.div
            initial={{ opacity: 0, x: 35 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            whileHover={{ y: -8 }}
            style={{
              ...styles.planCard,
              ...styles.premiumCard,
              border:
                plan === "Premium"
                  ? "1px solid #a78bfa"
                  : "1px solid rgba(34,211,238,0.25)",
            }}
          >
            <motion.div
              animate={{ y: [0, -5, 0] }}
              transition={{
                duration: 2.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              style={styles.popularBadge}
            >
              <Star size={13} fill="currentColor" />
              MOST POPULAR
            </motion.div>

            <div style={styles.premiumIcon}>
              <Crown size={27} color="#fff" />
            </div>

            <h2 style={styles.planName}>Premium Plan</h2>

            <p style={styles.mutedText}>
              Unlock the full power of VisionX.
            </p>

            <div style={styles.priceRow}>
              <AnimatePresence mode="wait">
                <motion.span
                  key={billing}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  style={styles.price}
                >
                  ₹{billing === "Monthly" ? 19 : 190}
                </motion.span>
              </AnimatePresence>

              <span style={styles.pricePeriod}>
                / {billing === "Monthly" ? "month" : "year"}
              </span>
            </div>

            {billing === "Yearly" && (
              <p style={styles.savingText}>
                <Sparkles size={14} />
                Save ₹38 with yearly billing
              </p>
            )}

            <div style={styles.planDivider} />

            <h4 style={styles.featureTitle}>
              Everything in Basic, plus
            </h4>

            {[
              "Unlimited Projects",
              "Advanced Analytics",
              "Priority Support",
              "Premium AI Features",
              "Secure Cloud Storage",
              "Advanced Reports",
            ].map((feature, index) => (
              <motion.div
                key={feature}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.07 }}
                style={styles.featureRow}
              >
                <Check size={17} color="#22d3ee" />
                {feature}
              </motion.div>
            ))}

            <motion.button
              whileHover={{
                scale: 1.04,
                boxShadow: "0 0 30px rgba(124,58,237,0.45)",
              }}
              whileTap={{ scale: 0.96 }}
              onClick={() => changePlan("Premium")}
              style={styles.premiumButton}
            >
              <Gem size={18} />
              {plan === "Premium" ? "Current Plan" : "Upgrade to Premium"}
              <ArrowUpRight size={17} />
            </motion.button>
          </motion.div>
        </div>

        {/* SUBSCRIPTION DETAILS */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          style={styles.detailsCard}
        >
          <div style={styles.detailsHeader}>
            <div style={styles.detailsIcon}>
              <Calendar size={22} color="#22d3ee" />
            </div>

            <div>
              <h3 style={styles.detailsTitle}>
                Subscription Details
              </h3>
              <p style={styles.mutedText}>
                Your current subscription information.
              </p>
            </div>
          </div>

          <div style={styles.detailsGrid}>
            <DetailItem
              icon={<Crown size={17} />}
              label="Selected Plan"
              value={plan}
            />

            <DetailItem
              icon={<CreditCard size={17} />}
              label="Billing Cycle"
              value={billing}
            />

            <DetailItem
              icon={<Clock size={17} />}
              label="Subscription Status"
              value="Demo Active"
            />

            <DetailItem
              icon={<ShieldCheck size={17} />}
              label="Payment Status"
              value="Not Connected"
            />
          </div>
        </motion.div>

        <p style={styles.footer}>
          VISIONX © 2026 · SUBSCRIPTION MANAGEMENT
        </p>
      </div>
    </div>
  );
}

interface SummaryCardProps {
  icon: ReactNode;
  title: string;
  value: string;
  color: string;
  variants: {
    hidden: { opacity: number; y: number };
    visible: {
      opacity: number;
      y: number;
      transition: { duration: number };
    };
  };
}

function SummaryCard({
  icon,
  title,
  value,
  color,
  variants,
}: SummaryCardProps) {
  return (
    <motion.div
      variants={variants}
      whileHover={{
        y: -7,
        borderColor: color,
        boxShadow: `0 12px 35px ${color}20`,
      }}
      style={styles.summaryCard}
    >
      <div style={{ ...styles.summaryIcon, color }}>
        {icon}
      </div>

      <p style={styles.summaryTitle}>{title}</p>

      <h2 style={styles.summaryValue}>{value}</h2>
    </motion.div>
  );
}

interface DetailItemProps {
  icon: ReactNode;
  label: string;
  value: string;
}

function DetailItem({ icon, label, value }: DetailItemProps) {
  return (
    <div style={styles.detailItem}>
      <div style={styles.detailIcon}>{icon}</div>

      <div>
        <p style={styles.detailLabel}>{label}</p>
        <h4 style={styles.detailValue}>{value}</h4>
      </div>
    </div>
  );
}

const styles: Record<string, CSSProperties> = {
  page: {
    minHeight: "100vh",
    padding: "30px",
    background: "#0b0618",
    color: "#f8fafc",
    boxSizing: "border-box",
    position: "relative",
    overflow: "hidden",
    fontFamily: "Inter, sans-serif",
  },
  container: {
    maxWidth: "1250px",
    margin: "0 auto",
    position: "relative",
    zIndex: 1,
  },
  glowOne: {
    position: "absolute",
    width: "350px",
    height: "350px",
    top: "-130px",
    right: "5%",
    background: "rgba(124,58,237,0.15)",
    filter: "blur(100px)",
    borderRadius: "50%",
    pointerEvents: "none",
  },
  glowTwo: {
    position: "absolute",
    width: "300px",
    height: "300px",
    top: "55%",
    left: "-150px",
    background: "rgba(34,211,238,0.09)",
    filter: "blur(100px)",
    borderRadius: "50%",
    pointerEvents: "none",
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    gap: "20px",
    marginBottom: "32px",
  },
  breadcrumb: {
    color: "#a78bfa",
    fontSize: "11px",
    letterSpacing: "2px",
    fontWeight: 700,
  },
  heading: {
    fontSize: "clamp(25px, 4vw, 32px)",
    margin: "8px 0",
    display: "flex",
    alignItems: "center",
  },
  subtitle: {
    color: "#a69ab9",
    fontSize: "13px",
  },
  secureBadge: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    background: "rgba(52,211,153,0.08)",
    border: "1px solid rgba(52,211,153,0.2)",
    borderRadius: "30px",
    padding: "11px 16px",
    fontSize: "12px",
  },
  notification: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    background: "#123b32",
    color: "#6ee7b7",
    border: "1px solid #277b60",
    padding: "14px 18px",
    borderRadius: "12px",
    marginBottom: "20px",
    fontSize: "13px",
  },
  summaryGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))",
    gap: "18px",
    marginBottom: "32px",
  },
  summaryCard: {
    background: "linear-gradient(145deg,#201333,#160e26)",
    border: "1px solid rgba(139,92,246,0.2)",
    borderRadius: "16px",
    padding: "22px",
    transition: "border-color 0.3s",
  },
  summaryIcon: {
    marginBottom: "15px",
  },
  summaryTitle: {
    color: "#a69ab9",
    fontSize: "12px",
    margin: "0 0 8px",
  },
  summaryValue: {
    fontSize: "22px",
    margin: 0,
  },
  billingSection: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    flexWrap: "wrap",
    gap: "18px",
    marginBottom: "24px",
  },
  sectionHeading: {
    fontSize: "19px",
    margin: "0 0 7px",
  },
  mutedText: {
    color: "#a69ab9",
    fontSize: "12px",
    margin: "5px 0",
  },
  toggleWrapper: {
    display: "flex",
    gap: "5px",
    padding: "5px",
    background: "#170e27",
    border: "1px solid #382451",
    borderRadius: "12px",
  },
  toggleButton: {
    border: "none",
    borderRadius: "9px",
    padding: "11px 17px",
    cursor: "pointer",
    fontSize: "12px",
    fontWeight: 700,
    display: "flex",
    alignItems: "center",
    gap: "8px",
  },
  saveBadge: {
    background: "#123b32",
    color: "#6ee7b7",
    fontSize: "9px",
    padding: "4px 6px",
    borderRadius: "5px",
  },
  planGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,340px),1fr))",
    gap: "22px",
    alignItems: "stretch",
  },
  planCard: {
    position: "relative",
    background: "linear-gradient(145deg,#201333,#160e26)",
    borderRadius: "20px",
    padding: "28px",
    transition: "border-color 0.3s",
    boxSizing: "border-box",
    display: "flex",
    flexDirection: "column",
  },
  premiumCard: {
    background:
      "radial-gradient(circle at 90% 0%,rgba(124,58,237,0.2),transparent 40%),linear-gradient(145deg,#25143e,#151027)",
  },
  planIcon: {
    width: "53px",
    height: "53px",
    borderRadius: "15px",
    background: "rgba(167,139,250,0.15)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: "18px",
  },
  premiumIcon: {
    width: "53px",
    height: "53px",
    borderRadius: "15px",
    background: "linear-gradient(135deg,#7c3aed,#2563eb)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: "18px",
    boxShadow: "0 8px 25px rgba(124,58,237,0.3)",
  },
  popularBadge: {
    position: "absolute",
    top: "20px",
    right: "20px",
    background: "linear-gradient(100deg,#7c3aed,#2563eb)",
    color: "white",
    padding: "7px 10px",
    borderRadius: "20px",
    fontSize: "9px",
    fontWeight: 800,
    display: "flex",
    alignItems: "center",
    gap: "5px",
  },
  planName: {
    fontSize: "22px",
    margin: "0 0 5px",
  },
  priceRow: {
    display: "flex",
    alignItems: "baseline",
    gap: "7px",
    marginTop: "20px",
    minHeight: "54px",
  },
  price: {
    fontSize: "40px",
    fontWeight: 800,
    letterSpacing: "-1.5px",
  },
  pricePeriod: {
    color: "#a69ab9",
    fontSize: "12px",
  },
  savingText: {
    color: "#6ee7b7",
    display: "flex",
    alignItems: "center",
    gap: "6px",
    fontSize: "11px",
    margin: "0 0 10px",
  },
  planDivider: {
    height: "1px",
    background: "rgba(167,139,250,0.2)",
    margin: "20px 0",
  },
  featureTitle: {
    fontSize: "13px",
    color: "#c4b5fd",
    margin: "0 0 17px",
  },
  featureRow: {
    display: "flex",
    alignItems: "center",
    gap: "11px",
    fontSize: "12px",
    color: "#e9d5ff",
    marginBottom: "15px",
  },
  planButton: {
    width: "100%",
    padding: "14px",
    borderRadius: "10px",
    color: "white",
    cursor: "pointer",
    fontSize: "12px",
    fontWeight: 700,
    marginTop: "auto",
    minHeight: "47px",
  },
  premiumButton: {
    width: "100%",
    padding: "14px",
    borderRadius: "10px",
    border: "none",
    background: "linear-gradient(100deg,#7c3aed,#2563eb)",
    color: "white",
    cursor: "pointer",
    fontSize: "12px",
    fontWeight: 700,
    marginTop: "auto",
    minHeight: "47px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "9px",
  },
  detailsCard: {
    marginTop: "30px",
    padding: "25px",
    borderRadius: "18px",
    background: "linear-gradient(145deg,#201333,#160e26)",
    border: "1px solid rgba(139,92,246,0.2)",
  },
  detailsHeader: {
    display: "flex",
    alignItems: "center",
    gap: "14px",
    marginBottom: "25px",
  },
  detailsIcon: {
    width: "45px",
    height: "45px",
    borderRadius: "12px",
    background: "rgba(34,211,238,0.1)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  detailsTitle: {
    fontSize: "17px",
    margin: "0 0 5px",
  },
  detailsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit,minmax(190px,1fr))",
    gap: "22px",
  },
  detailItem: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
  },
  detailIcon: {
    color: "#a78bfa",
    background: "rgba(167,139,250,0.1)",
    width: "38px",
    height: "38px",
    borderRadius: "10px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  detailLabel: {
    color: "#a69ab9",
    fontSize: "10px",
    margin: "0 0 5px",
  },
  detailValue: {
    fontSize: "13px",
    margin: 0,
  },
  footer: {
    color: "#75658d",
    textAlign: "center",
    fontSize: "10px",
    marginTop: "35px",
    letterSpacing: "1px",
  },
};

export default MySubscription;
