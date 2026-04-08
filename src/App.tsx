import { useState, useEffect } from 'react';
import { 
  Pill,
  Phone,
  Activity, 
  AlertTriangle, 
  Bell, 
  ChevronRight, 
  Heart, 
  Home, 
  Info, 
  LayoutDashboard, 
  LineChart, 
  Menu, 
  Monitor, 
  Shield, 
  Thermometer, 
  User, 
  X,
  Clock,
  CheckCircle2
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('Home');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Home', icon: Home },
    { name: 'Live Monitor', icon: Monitor },
    { name: 'Health Insights', icon: LineChart },
    { name: 'Alerts', icon: Bell },
  ];

  const medications = [
    { name: 'Lisinopril', dosage: '10mg', time: '08:00 AM', purpose: 'Blood Pressure' },
    { name: 'Metformin', dosage: '500mg', time: '09:00 AM', purpose: 'Diabetes' },
    { name: 'Atorvastatin', dosage: '20mg', time: '08:00 PM', purpose: 'Cholesterol' },
    { name: 'Levothyroxine', dosage: '50mcg', time: '07:00 AM', purpose: 'Thyroid' },
    { name: 'Amlodipine', dosage: '5mg', time: '08:00 AM', purpose: 'Blood Pressure' },
  ];

  const recentAlerts = [
    { id: 1, type: 'Inactivity', time: '2h ago', status: 'Resolved', severity: 'low' },
    { id: 2, type: 'Temp Spike', time: '5h ago', status: 'Checked', severity: 'medium' },
    { id: 3, type: 'System Check', time: '1d ago', status: 'Normal', severity: 'low' },
  ];

  return (
    <div className="min-h-screen font-sans selection:bg-blue-500/30 bg-slate-950 text-white">
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-slate-950/90 backdrop-blur-lg border-b border-blue-500/20 py-3' : 'bg-transparent py-5'}`}>
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <div className="flex items-center gap-2 group cursor-pointer">
            <div className="w-10 h-10 bg-gradient-to-br from-white to-blue-500 rounded-none flex items-center justify-center shadow-lg shadow-blue-500/20 group-hover:scale-105 transition-transform">
              <Heart className="text-slate-950 w-6 h-6 fill-slate-950/20" />
            </div>
            <span className="text-xl font-display font-bold tracking-tight text-white">Guardian<span className="text-blue-400">Pulse</span></span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <button
                key={item.name}
                onClick={() => setActiveTab(item.name)}
                className={`text-xs font-bold uppercase tracking-widest transition-colors hover:text-blue-400 flex items-center gap-2 ${activeTab === item.name ? 'text-blue-400' : 'text-slate-300'}`}
              >
                <item.icon className="w-4 h-4" />
                {item.name}
              </button>
            ))}
            <button className="bg-white hover:bg-slate-200 text-slate-950 px-6 py-2 rounded-none text-xs font-bold uppercase tracking-widest transition-all">
              Sign In
            </button>
          </div>

          {/* Mobile Toggle */}
          <button className="md:hidden text-slate-400" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-slate-950 pt-24 px-6 md:hidden"
          >
            <div className="flex flex-col gap-6">
              {navItems.map((item) => (
                <button
                  key={item.name}
                  onClick={() => {
                    setActiveTab(item.name);
                    setIsMenuOpen(false);
                  }}
                  className="text-2xl font-display font-semibold text-slate-200 flex items-center gap-4"
                >
                  <item.icon className="w-6 h-6 text-blue-400" />
                  {item.name}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <main className="pt-32 pb-20">
        {/* Live Status Bar */}
        <div className="max-w-7xl mx-auto px-6 mb-8">
          <div className="bg-blue-600/10 border border-blue-500/30 p-4 flex items-center justify-between rounded-none">
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 bg-blue-400 rounded-none animate-pulse" />
              <span className="text-xs font-black uppercase tracking-widest text-blue-400">Live Status:</span>
              <span className="text-sm font-bold text-white">Heat is detected, person movement active</span>
            </div>
            <div className="hidden md:flex items-center gap-4 text-[10px] font-bold text-slate-500 uppercase tracking-tighter">
              <span>Last Updated: Just Now</span>
              <span className="w-1 h-1 bg-slate-700 rounded-none" />
              <span>Signal Strength: Excellent</span>
            </div>
          </div>
        </div>

        {/* Hero Section */}
        <section className="max-w-7xl mx-auto px-6 mb-24">
          <div className="relative overflow-hidden rounded-none glass-card p-12 md:p-20 text-center border-2 border-blue-500/20">
            {/* Background Accents */}
            <div className="absolute -top-24 -right-24 w-96 h-96 bg-blue-500/5 blur-[120px] rounded-none" />
            <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-white/5 blur-[120px] rounded-none" />
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-none bg-blue-500/10 border border-blue-500/30 text-blue-400 text-[10px] font-black uppercase tracking-[0.2em] mb-8">
                <Activity className="w-3 h-3" />
                Active Monitoring System
              </div>
              <h1 className="text-5xl md:text-8xl font-display font-black text-white mb-6 tracking-tighter">
                Guardian<span className="gradient-text">Pulse</span>
              </h1>
              <p className="text-lg md:text-xl text-slate-300 max-w-2xl mx-auto mb-12 leading-relaxed font-light">
                Real-time elderly health monitoring and emergency response system. 
                Ensuring safety and peace of mind for families through advanced sensing technology.
              </p>
              
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <a 
                  href="http://127.0.0.1:5000"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative px-10 py-5 bg-blue-600 hover:bg-blue-500 text-white rounded-none font-black uppercase tracking-widest transition-all shadow-2xl shadow-blue-500/20 flex items-center gap-3 overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/10 to-white/0 -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
                  <Monitor className="w-5 h-5" />
                  Open Live Monitoring
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </a>
                <a 
                  href="http://localhost:5173/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-10 py-5 bg-transparent hover:bg-white/5 text-white rounded-none font-black uppercase tracking-widest transition-all border-2 border-white/20 flex items-center gap-3"
                >
                  <LayoutDashboard className="w-5 h-5 text-blue-400" />
                  Elder Dashboard
                </a>
                <a 
                  href="tel:911"
                  className="px-10 py-5 bg-white hover:bg-slate-100 text-slate-950 rounded-none font-black uppercase tracking-widest transition-all flex items-center gap-3 border-2 border-white"
                >
                  <Phone className="w-5 h-5" />
                  Emergency Ambulance
                </a>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Medications Section */}
        <section className="max-w-7xl mx-auto px-6 mb-24">
          <div className="flex flex-col md:flex-row items-end justify-between mb-12 gap-6">
            <div className="max-w-xl">
              <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-4 uppercase tracking-tighter">Medication Schedule</h2>
              <p className="text-slate-400">Real-time tracking of daily medications and dosage adherence for optimal health management.</p>
            </div>
            <div className="flex items-center gap-2 text-blue-400 font-bold text-xs uppercase tracking-widest cursor-pointer hover:underline">
              Manage Prescriptions <ChevronRight className="w-4 h-4" />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            {medications.map((med, index) => (
              <motion.div
                key={med.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass-card p-6 rounded-none hover:border-blue-400/50 transition-colors group border-l-4 border-l-blue-500"
              >
                <div className="w-10 h-10 bg-blue-500/10 rounded-none flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
                  <Pill className="w-5 h-5 text-blue-400" />
                </div>
                <h3 className="text-lg font-display font-bold text-white mb-1 uppercase tracking-tight">{med.name}</h3>
                <div className="flex flex-col gap-1">
                  <span className="text-xs font-black text-blue-400 uppercase tracking-widest">{med.dosage}</span>
                  <span className="text-[10px] text-slate-500 font-bold flex items-center gap-1 uppercase">
                    <Clock className="w-3 h-3" />
                    {med.time}
                  </span>
                  <span className="text-[10px] text-slate-400 mt-2 font-medium">{med.purpose}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Health Insights / How it works */}
        <section className="max-w-7xl mx-auto px-6 mb-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-br from-blue-500/10 to-white/5 blur-3xl rounded-none" />
              <div className="relative glass-card rounded-none p-8 overflow-hidden border-2 border-blue-500/20">
                <div className="flex items-center justify-between mb-8">
                  <h3 className="text-lg font-bold text-white flex items-center gap-2 uppercase tracking-widest">
                    <LineChart className="w-5 h-5 text-blue-400" />
                    Signal Analysis
                  </h3>
                  <div className="px-3 py-1 bg-blue-500/10 text-blue-400 text-[10px] font-black uppercase rounded-none border border-blue-500/30">
                    Live Processing
                  </div>
                </div>
                
                {/* Mock Graph UI */}
                <div className="space-y-4">
                  {[60, 40, 80, 50].map((height, i) => (
                    <div key={i} className="h-12 w-full bg-slate-800/50 rounded-none overflow-hidden relative border border-slate-700">
                      <motion.div 
                        initial={{ width: 0 }}
                        whileInView={{ width: `${height}%` }}
                        transition={{ duration: 1.5, delay: i * 0.2 }}
                        className={`absolute inset-y-0 left-0 bg-gradient-to-r ${i % 2 === 0 ? 'from-blue-600 to-blue-400' : 'from-white to-blue-200'} opacity-30`} 
                      />
                      <div className="absolute inset-0 flex items-center justify-between px-4">
                        <span className="text-[10px] font-mono text-slate-400 uppercase font-bold">Sensor_{i+1}</span>
                        <span className="text-[10px] font-mono text-white font-bold">{height}.4 Hz</span>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-8 pt-8 border-t border-slate-800/50 flex items-center gap-6">
                  <div className="flex flex-col">
                    <span className="text-[10px] text-slate-500 uppercase font-black mb-1">Uptime</span>
                    <span className="text-white font-display font-black">99.9%</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[10px] text-slate-500 uppercase font-black mb-1">Latency</span>
                    <span className="text-white font-display font-black">14ms</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[10px] text-slate-500 uppercase font-black mb-1">Status</span>
                    <span className="text-blue-400 font-display font-black flex items-center gap-1 uppercase">
                      <div className="w-1.5 h-1.5 bg-blue-400 rounded-none animate-pulse" />
                      Stable
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-3xl md:text-4xl font-display font-black text-white mb-6 uppercase tracking-tighter">Intelligent Health Insights</h2>
              <div className="space-y-8">
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-none bg-blue-500/10 flex-shrink-0 flex items-center justify-center border border-blue-500/30">
                    <span className="text-blue-400 font-black">01</span>
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-white mb-2 uppercase tracking-tight">Continuous Signal Processing</h4>
                    <p className="text-slate-300 text-sm leading-relaxed">The system continuously monitors motion signals and environmental data, filtering noise to focus on critical human activity metrics.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-none bg-white/10 flex-shrink-0 flex items-center justify-center border border-white/20">
                    <span className="text-white font-black">02</span>
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-white mb-2 uppercase tracking-tight">Anomaly Detection</h4>
                    <p className="text-slate-300 text-sm leading-relaxed">Advanced algorithms detect abnormal inactivity patterns or sudden environmental changes that could indicate a potential emergency.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-none bg-blue-400/10 flex-shrink-0 flex items-center justify-center border border-blue-400/30">
                    <span className="text-blue-300 font-black">03</span>
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-white mb-2 uppercase tracking-tight">Proactive Caregiver Alerts</h4>
                    <p className="text-slate-300 text-sm leading-relaxed">GuardianPulse provides real-time alerts to caregivers, ensuring immediate response capability when every second counts.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Alerts & Status Section */}
        <section className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 glass-card rounded-none p-8 border-t-4 border-t-blue-500">
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-xl font-display font-bold text-white flex items-center gap-2 uppercase tracking-tight">
                  <Bell className="w-5 h-5 text-blue-400" />
                  Recent System Alerts
                </h3>
                <button className="text-[10px] font-black text-slate-500 hover:text-white uppercase tracking-[0.2em] transition-colors">Clear All</button>
              </div>
              
              <div className="space-y-4">
                {recentAlerts.map((alert) => (
                  <div key={alert.id} className="flex items-center justify-between p-4 bg-slate-900/40 rounded-none border border-slate-800 hover:border-blue-500/50 transition-colors">
                    <div className="flex items-center gap-4">
                      <div className={`w-10 h-10 rounded-none flex items-center justify-center ${alert.severity === 'medium' ? 'bg-blue-400/10 text-blue-400' : 'bg-white/10 text-white'}`}>
                        <AlertTriangle className="w-5 h-5" />
                      </div>
                      <div>
                        <h5 className="text-sm font-bold text-white uppercase tracking-tight">{alert.type} Detected</h5>
                        <p className="text-[10px] text-slate-500 flex items-center gap-1 font-bold">
                          <Clock className="w-3 h-3" />
                          {alert.time}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{alert.status}</span>
                      <CheckCircle2 className="w-4 h-4 text-blue-400" />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="glass-card rounded-none p-8 bg-gradient-to-br from-blue-900/40 to-slate-900 border-2 border-blue-500/30">
              <div className="w-12 h-12 bg-white/10 rounded-none flex items-center justify-center mb-6 border border-white/20">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-display font-bold text-white mb-4 uppercase tracking-tight">System Reliability</h3>
              <p className="text-slate-300 text-sm leading-relaxed mb-6 font-light">
                GuardianPulse is built on enterprise-grade infrastructure with 256-bit encryption. Your data is secure and your monitoring is always active.
              </p>
              <ul className="space-y-3">
                {['End-to-end Encryption', '99.9% Uptime Guarantee', 'Instant Cloud Sync'].map((item) => (
                  <li key={item} className="flex items-center gap-2 text-[10px] font-black text-white uppercase tracking-widest">
                    <CheckCircle2 className="w-4 h-4 text-blue-400" />
                    {item}
                  </li>
                ))}
              </ul>
              <button className="w-full mt-8 py-4 bg-white text-slate-950 rounded-none font-black text-xs uppercase tracking-[0.2em] hover:bg-blue-50 transition-colors">
                View Security Audit
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-900 py-12">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex items-center gap-2">
            <Heart className="text-blue-400 w-5 h-5" />
            <span className="text-lg font-display font-bold text-white">GuardianPulse</span>
          </div>
          <p className="text-slate-500 text-sm">© 2026 GuardianPulse Healthcare Systems. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-slate-500 hover:text-white transition-colors"><User className="w-5 h-5" /></a>
            <a href="#" className="text-slate-500 hover:text-white transition-colors"><LayoutDashboard className="w-5 h-5" /></a>
          </div>
        </div>
      </footer>
    </div>
  );
}
