
import { useState, type ReactNode, type CSSProperties } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Check,
  Crown,
  Zap,
  Calendar,
  ShieldCheck,
  CreditCard,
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
            </h1>

            <p style={styles.subtitle}>
              Manage your plan, billing and premium features.
            </p>
          </div>

          <div style={styles.secureBadge}>
            <ShieldCheck size={17} color="var(--vx-success)" />
            Secure Billing
          </div>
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
            color="var(--vx-accent)"
            variants={cardVariants}
          />

          <SummaryCard
            icon={<CreditCard size={23} />}
            title="Billing Amount"
            value={`₹${price}`}
            color="var(--vx-secondary)"
            variants={cardVariants}
          />

          <SummaryCard
            icon={<ShieldCheck size={23} />}
            title="Subscription Status"
            value="Demo Active"
            color="var(--vx-success)"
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
                      ? "var(--vx-brand-button)"
                      : "transparent",
                  color: billing === option ? "var(--vx-text)" : "var(--vx-muted)",
                  boxShadow:
                    billing === option
                      ? "none"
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
            whileHover={{ y: -8, borderColor: "var(--vx-brand-fill)" }}
            style={{
              ...styles.planCard,
              border:
                plan === "Basic"
                  ? "1px solid var(--vx-brand-fill)"
                  : "1px solid rgba(185,140,96,0.18)",
            }}
          >
            <div style={styles.planIcon}>
              <Zap size={25} color="var(--vx-accent)" />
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
                <Check size={17} color="var(--vx-success)" />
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
                    ? "var(--vx-surface-hover)"
                    : "rgba(185,140,96,0.13)",
                border: "1px solid var(--vx-border-strong)",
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
                  ? "1px solid var(--vx-accent)"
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
              <Crown size={27} color="var(--vx-text)" />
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
                <Check size={14} />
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
                <Check size={17} color="var(--vx-secondary)" />
                {feature}
              </motion.div>
            ))}

            <motion.button
              whileHover={{
                scale: 1.04,
                boxShadow: "0 0 30px rgba(185,140,96,0.45)",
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
              <Calendar size={22} color="var(--vx-secondary)" />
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
        y: -2,
        borderColor: color,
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
    background: "var(--vx-page-bg)",
    color: "var(--vx-text)",
    boxSizing: "border-box",
    position: "relative",
  },
  container: {
    maxWidth: "1250px",
    margin: "0 auto",
    position: "relative",
    zIndex: 1,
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
    color: "var(--vx-accent)",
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
    color: "var(--vx-muted)",
    fontSize: "13px",
  },
  secureBadge: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    background: "rgba(145,169,155,0.08)",
    border: "1px solid rgba(145,169,155,0.2)",
    borderRadius: "30px",
    padding: "11px 16px",
    fontSize: "12px",
  },
  notification: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    background: "var(--vx-surface-hover)",
    color: "var(--vx-secondary-soft)",
    border: "1px solid #829b82",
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
    background: "var(--vx-surface)",
    border: "1px solid rgba(185,140,96,0.2)",
    borderRadius: "12px",
    padding: "22px",
    transition: "border-color 0.3s",
  },
  summaryIcon: {
    marginBottom: "15px",
  },
  summaryTitle: {
    color: "var(--vx-muted)",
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
    color: "var(--vx-muted)",
    fontSize: "12px",
    margin: "5px 0",
  },
  toggleWrapper: {
    display: "flex",
    gap: "5px",
    padding: "5px",
    background: "var(--vx-surface)",
    border: "1px solid var(--vx-surface-hover)",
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
    background: "var(--vx-surface-hover)",
    color: "var(--vx-secondary-soft)",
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
    background: "var(--vx-surface)",
    borderRadius: "12px",
    padding: "28px",
    transition: "border-color 0.3s",
    boxSizing: "border-box",
    display: "flex",
    flexDirection: "column",
  },
  premiumCard: {
    background: "var(--vx-surface)",
  },
  planIcon: {
    width: "53px",
    height: "53px",
    borderRadius: "15px",
    background: "rgba(194,151,109,0.15)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: "18px",
  },
  premiumIcon: {
    width: "53px",
    height: "53px",
    borderRadius: "15px",
    background: "var(--vx-brand-button)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: "18px",
  },
  popularBadge: {
    position: "absolute",
    top: "20px",
    right: "20px",
    background: "var(--vx-brand-button)",
    color: "var(--vx-text)",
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
    color: "var(--vx-muted)",
    fontSize: "12px",
  },
  savingText: {
    color: "var(--vx-secondary-soft)",
    display: "flex",
    alignItems: "center",
    gap: "6px",
    fontSize: "11px",
    margin: "0 0 10px",
  },
  planDivider: {
    height: "1px",
    background: "rgba(194,151,109,0.2)",
    margin: "20px 0",
  },
  featureTitle: {
    fontSize: "13px",
    color: "var(--vx-accent-soft)",
    margin: "0 0 17px",
  },
  featureRow: {
    display: "flex",
    alignItems: "center",
    gap: "11px",
    fontSize: "12px",
    color: "var(--vx-text-soft)",
    marginBottom: "15px",
  },
  planButton: {
    width: "100%",
    padding: "14px",
    borderRadius: "10px",
    color: "var(--vx-text)",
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
    background: "var(--vx-brand-button)",
    color: "var(--vx-text)",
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
    background: "var(--vx-surface)",
    border: "1px solid rgba(185,140,96,0.2)",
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
    color: "var(--vx-accent)",
    background: "rgba(194,151,109,0.1)",
    width: "38px",
    height: "38px",
    borderRadius: "10px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  detailLabel: {
    color: "var(--vx-muted)",
    fontSize: "10px",
    margin: "0 0 5px",
  },
  detailValue: {
    fontSize: "13px",
    margin: 0,
  },
  footer: {
    color: "var(--vx-subtle)",
    textAlign: "center",
    fontSize: "10px",
    marginTop: "35px",
    letterSpacing: "1px",
  },
};

export default MySubscription;
