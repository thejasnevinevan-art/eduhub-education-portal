import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  BarChart2,
  Bell,
  BookOpen,
  ChevronDown,
  CreditCard,
  FileText,
  GraduationCap,
  LayoutDashboard,
  Library,
  LogOut,
  Menu,
  Search,
  Settings,
  TrendingUp,
  Users,
  Wallet,
  X,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";

interface DashboardPageProps {
  onLogout: () => void;
}

const navItems = [
  { icon: LayoutDashboard, label: "Dashboard", active: true },
  { icon: BookOpen, label: "My Courses" },
  { icon: Users, label: "Student Management" },
  { icon: Library, label: "Content Library" },
  { icon: CreditCard, label: "Payments & Earnings" },
  { icon: FileText, label: "Assignments" },
  { icon: BarChart2, label: "Reports" },
  { icon: Settings, label: "Settings" },
];

const sparklineData = [40, 55, 45, 60, 52, 70, 65, 80, 72, 90, 85, 100];

function Sparkline() {
  const width = 200;
  const height = 60;
  const padding = 4;
  const max = Math.max(...sparklineData);
  const min = Math.min(...sparklineData);
  const range = max - min || 1;

  const points = sparklineData.map((val, i) => {
    const x =
      padding + (i / (sparklineData.length - 1)) * (width - padding * 2);
    const y = height - padding - ((val - min) / range) * (height - padding * 2);
    return `${x},${y}`;
  });

  const polyline = points.join(" ");
  const areaPoints = `${padding},${height - padding} ${polyline} ${width - padding},${height - padding}`;

  return (
    <svg
      role="img"
      aria-label="Earnings trend sparkline"
      viewBox={`0 0 ${width} ${height}`}
      className="w-full h-14"
      preserveAspectRatio="none"
    >
      <title>Earnings trend</title>
      <defs>
        <linearGradient id="sparkGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="oklch(0.63 0.1 195)" stopOpacity="0.3" />
          <stop offset="100%" stopColor="oklch(0.63 0.1 195)" stopOpacity="0" />
        </linearGradient>
      </defs>
      <polygon points={areaPoints} fill="url(#sparkGrad)" />
      <polyline
        points={polyline}
        fill="none"
        stroke="oklch(0.63 0.1 195)"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function DashboardPage({ onLogout }: DashboardPageProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-20 lg:hidden"
          onClick={() => setSidebarOpen(false)}
          onKeyDown={(e) => e.key === "Escape" && setSidebarOpen(false)}
          role="button"
          tabIndex={0}
          aria-label="Close sidebar"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed lg:static inset-y-0 left-0 z-30 flex flex-col w-64 transition-transform duration-300 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
        style={{
          background:
            "linear-gradient(180deg, oklch(0.2 0.048 225) 0%, oklch(0.28 0.05 220) 100%)",
        }}
      >
        {/* Brand */}
        <div
          className="flex items-center gap-3 px-6 py-5 border-b"
          style={{ borderColor: "oklch(0.32 0.04 225)" }}
        >
          <div
            className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
            style={{ background: "oklch(0.63 0.1 195)" }}
          >
            <GraduationCap className="w-5 h-5 text-white" />
          </div>
          <div>
            <p className="text-white font-bold text-sm leading-tight">EduHub</p>
            <p className="text-xs" style={{ color: "oklch(0.65 0.05 210)" }}>
              Education
            </p>
          </div>
          <button
            type="button"
            className="ml-auto lg:hidden text-white/60 hover:text-white"
            onClick={() => setSidebarOpen(false)}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto py-4 px-3">
          {navItems.map((item) => (
            <button
              type="button"
              key={item.label}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg mb-0.5 text-sm font-medium transition-all ${
                item.active
                  ? "text-white"
                  : "text-white/60 hover:text-white hover:bg-white/5"
              }`}
              style={item.active ? { background: "oklch(0.63 0.1 195)" } : {}}
              data-ocid={`nav.${item.label.toLowerCase().replace(/[^a-z0-9]/g, "_")}.link`}
            >
              <item.icon className="w-4 h-4 flex-shrink-0" />
              {item.label}
            </button>
          ))}
        </nav>

        {/* Logout */}
        <div
          className="p-4 border-t"
          style={{ borderColor: "oklch(0.32 0.04 225)" }}
        >
          <button
            type="button"
            onClick={onLogout}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-white/60 hover:text-white hover:bg-white/5 transition-all"
            data-ocid="nav.logout.button"
          >
            <LogOut className="w-4 h-4" />
            Logout
          </button>
        </div>
      </aside>

      {/* Main */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Header */}
        <header className="bg-card border-b border-border px-6 py-3 flex items-center gap-4 flex-shrink-0">
          <button
            type="button"
            className="lg:hidden text-muted-foreground hover:text-foreground"
            onClick={() => setSidebarOpen(true)}
          >
            <Menu className="w-5 h-5" />
          </button>

          {/* Search */}
          <div className="flex-1 max-w-sm">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search courses, students..."
                className="w-full pl-9 pr-4 py-2 text-sm bg-background border border-border rounded-full focus:outline-none focus:ring-2 focus:ring-ring placeholder:text-muted-foreground"
                data-ocid="header.search_input"
              />
            </div>
          </div>

          <div className="ml-auto flex items-center gap-3">
            {/* Bell */}
            <button
              type="button"
              className="relative w-9 h-9 flex items-center justify-center rounded-full hover:bg-muted transition-colors"
              data-ocid="header.bell.button"
            >
              <Bell className="w-5 h-5 text-muted-foreground" />
              <span
                className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full"
                style={{ background: "oklch(0.63 0.1 195)" }}
              />
            </button>

            {/* User chip */}
            <div className="flex items-center gap-2 pl-2 pr-3 py-1.5 rounded-full border border-border hover:bg-muted cursor-pointer transition-colors">
              <div
                className="w-7 h-7 rounded-full flex items-center justify-center text-white text-xs font-bold"
                style={{ background: "oklch(0.63 0.1 195)" }}
              >
                D
              </div>
              <div className="hidden sm:block">
                <p className="text-xs font-semibold leading-none text-foreground">
                  Deon
                </p>
                <p className="text-xs text-muted-foreground leading-none mt-0.5">
                  Student
                </p>
              </div>
              <ChevronDown className="w-3 h-3 text-muted-foreground" />
            </div>
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 overflow-y-auto p-6">
          {/* Greeting */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="mb-6"
          >
            <p className="text-muted-foreground text-sm mb-1">
              Welcome Back, Deon! 👋
            </p>
            <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
          </motion.div>

          {/* Card grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
            {/* Profile Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.1 }}
              className="bg-card rounded-xl shadow-card border border-border p-6"
              data-ocid="profile.card"
            >
              <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-4">
                Profile
              </h2>
              <div className="flex flex-col items-center text-center">
                <div
                  className="w-16 h-16 rounded-full flex items-center justify-center text-white text-2xl font-bold mb-3"
                  style={{
                    background:
                      "linear-gradient(135deg, oklch(0.63 0.1 195), oklch(0.52 0.1 195))",
                  }}
                >
                  D
                </div>
                <h3 className="text-lg font-bold text-foreground">Deon</h3>
                <p className="text-sm text-muted-foreground">Student</p>
                <p className="text-xs text-muted-foreground mt-0.5">
                  deon123@eduhub.com
                </p>
                <span
                  className="mt-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold"
                  style={{
                    background: "oklch(0.93 0.05 150)",
                    color: "oklch(0.4 0.12 150)",
                  }}
                >
                  <span
                    className="w-1.5 h-1.5 rounded-full"
                    style={{ background: "oklch(0.56 0.12 150)" }}
                  />
                  Active
                </span>
              </div>
              <div className="mt-5 pt-4 border-t border-border space-y-2">
                <div className="flex justify-between text-xs">
                  <span className="text-muted-foreground">Member since</span>
                  <span className="font-medium text-foreground">Jan 2024</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-muted-foreground">Student ID</span>
                  <span className="font-medium text-foreground">
                    #EH-2024-001
                  </span>
                </div>
              </div>
            </motion.div>

            {/* Earnings Overview Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.2 }}
              className="bg-card rounded-xl shadow-card border border-border p-6"
              data-ocid="earnings.card"
            >
              <div className="flex items-center justify-between mb-2">
                <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">
                  Earnings Overview
                </h2>
                <TrendingUp
                  className="w-4 h-4"
                  style={{ color: "oklch(0.63 0.1 195)" }}
                />
              </div>

              <div className="mb-1">
                <p className="text-3xl font-bold text-foreground">₹347</p>
                <p className="text-xs text-muted-foreground">Total Earnings</p>
              </div>

              <span
                className="inline-flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded-full mb-3"
                style={{
                  background: "oklch(0.93 0.05 150)",
                  color: "oklch(0.4 0.12 150)",
                }}
              >
                +12% increase
              </span>

              <div className="my-3">
                <Sparkline />
              </div>

              <div className="flex items-center justify-between text-xs pt-3 border-t border-border">
                <span className="text-muted-foreground">Last Payment</span>
                <span className="font-semibold text-foreground">₹347</span>
              </div>
            </motion.div>

            {/* Balance Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.25 }}
              className="bg-card rounded-xl shadow-card border border-border p-6"
              data-ocid="balance.card"
            >
              <div className="flex items-center justify-between mb-2">
                <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">
                  Balance
                </h2>
                <Wallet
                  className="w-4 h-4"
                  style={{ color: "oklch(0.63 0.1 195)" }}
                />
              </div>

              <div className="mb-2">
                <p className="text-3xl font-bold text-foreground">₹1,347</p>
                <p className="text-xs text-muted-foreground">
                  Available Balance
                </p>
              </div>

              <span
                className="inline-flex items-center gap-1 text-sm font-semibold px-2 py-0.5 rounded-full"
                style={{
                  background: "oklch(0.93 0.05 150)",
                  color: "oklch(0.4 0.12 150)",
                }}
              >
                + ₹1,000
              </span>
            </motion.div>

            {/* Quick Stats Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.3 }}
              className="bg-card rounded-xl shadow-card border border-border p-6 md:col-span-2 xl:col-span-1"
              data-ocid="stats.card"
            >
              <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-4">
                Quick Stats
              </h2>
              <div className="space-y-5">
                <div>
                  <div className="flex justify-between text-sm mb-1.5">
                    <span className="font-medium text-foreground">
                      Active Courses
                    </span>
                    <span
                      className="font-bold"
                      style={{ color: "oklch(0.63 0.1 195)" }}
                    >
                      3
                    </span>
                  </div>
                  <Progress value={60} className="h-1.5" />
                </div>

                <div>
                  <div className="flex justify-between text-sm mb-1.5">
                    <span className="font-medium text-foreground">
                      Assignments Pending
                    </span>
                    <Badge
                      variant="secondary"
                      className="text-xs font-semibold px-2 py-0"
                    >
                      2
                    </Badge>
                  </div>
                  <Progress value={33} className="h-1.5" />
                </div>

                <div>
                  <div className="flex justify-between text-sm mb-1.5">
                    <span className="font-medium text-foreground">
                      Avg. Score
                    </span>
                    <span
                      className="font-bold"
                      style={{ color: "oklch(0.56 0.12 150)" }}
                    >
                      88%
                    </span>
                  </div>
                  <Progress value={88} className="h-1.5" />
                </div>
              </div>

              <div className="mt-5 pt-4 border-t border-border grid grid-cols-3 gap-2 text-center">
                <div>
                  <p className="text-lg font-bold text-foreground">3</p>
                  <p className="text-xs text-muted-foreground">Courses</p>
                </div>
                <div>
                  <p className="text-lg font-bold text-foreground">12</p>
                  <p className="text-xs text-muted-foreground">Lessons</p>
                </div>
                <div>
                  <p className="text-lg font-bold text-foreground">5</p>
                  <p className="text-xs text-muted-foreground">Completed</p>
                </div>
              </div>
            </motion.div>
          </div>

          <p className="text-center text-xs text-muted-foreground mt-8">
            © {new Date().getFullYear()} X9 Developers
          </p>
        </main>
      </div>
    </div>
  );
}
