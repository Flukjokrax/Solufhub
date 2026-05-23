import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Shield, 
  Wallet, 
  Link as LinkIcon, 
  Bolt, 
  CheckCircle2, 
  Github, 
  Twitter, 
  Disc as Discord, 
  Send,
  PlayCircle,
  BookOpen,
  ChevronRight,
  Menu,
  X,
  Globe,
  Apple,
  Chrome,
  Sun,
  Moon,
  Zap
} from 'lucide-react';
import { SequenceConnect, createConfig, useOpenConnectModal } from '@0xsequence/connect';

type Theme = 'dark' | 'light' | 'midnight';

const CHAINS = [
  "Telos Testnet", "BSC Testnet", "Moonbase Alpha", "Soneium Minato", "B3 Sepolia", 
  "Monad Testnet", "ApeChain Testnet", "Homeverse Testnet", "Avalanche Testnet", 
  "Somnia Testnet", "Amoy", "Base Sepolia", "Arbitrum Sepolia", "Sepolia", 
  "Optimism Sepolia", "Toy Testnet", "SKALE Nebula Testnet", "Blast Sepolia", 
  "Xai Sepolia", "ApeChain", "Arbitrum Nova", "Xai", "Arbitrum", "Telos", 
  "Soneium", "SKALE Nebula", "Polygon zkEVM", "Polygon", "Optimism", 
  "Homeverse", "Moonbeam", "Gnosis", "Etherlink", "Mainnet", "BSC", 
  "Blast", "Base", "B3", "Avalanche", "Incentiv Testnet v2", "Sandbox Testnet", 
  "Arc Testnet", "Katana", "Etherlink ShadowNet Testnet", "Incentiv"
];

const WALLET_PROVIDERS = [
  { name: 'Google', icon: Chrome, color: 'text-red-500' },
  { name: 'Apple', icon: Apple, color: 'text-gray-300' },
  { name: 'MetaMask', icon: Globe, color: 'text-blue-500' },
  { name: 'Coinbase', icon: Wallet, color: 'text-blue-400' },
  { name: 'WalletConnect', icon: LinkIcon, color: 'text-green-400' },
  { name: 'Ethereum', icon: Globe, color: 'text-purple-400' },
];

function LandingPage({ theme, setTheme }: { theme: Theme, setTheme: (t: Theme) => void }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [connectionStatus, setConnectionStatus] = useState<'idle' | 'connecting' | 'connected'>('idle');
  const { setOpen } = useOpenConnectModal() as any;

  const handleConnect = () => {
    // Open the real Sequence connect modal
    setOpen(true);
    
    // Also simulate the local UI state for visual feedback in the hero
    setConnectionStatus('connecting');
    setTimeout(() => {
      setConnectionStatus('connected');
    }, 3000);
  };

  const ThemeSwitcher = () => (
    <div className="flex items-center bg-card-bg border border-border-subtle rounded-full p-1">
      <button 
        onClick={() => setTheme('light')}
        className={`p-1.5 rounded-full transition-all ${theme === 'light' ? 'bg-primary text-white' : 'text-text-main opacity-50 hover:opacity-100'}`}
        title="Light Mode"
      >
        <Sun className="w-4 h-4" />
      </button>
      <button 
        onClick={() => setTheme('dark')}
        className={`p-1.5 rounded-full transition-all ${theme === 'dark' ? 'bg-primary text-white' : 'text-text-main opacity-50 hover:opacity-100'}`}
        title="Dark Mode"
      >
        <Moon className="w-4 h-4" />
      </button>
      <button 
        onClick={() => setTheme('midnight')}
        className={`p-1.5 rounded-full transition-all ${theme === 'midnight' ? 'bg-primary text-white' : 'text-text-main opacity-50 hover:opacity-100'}`}
        title="Midnight Mode"
      >
        <Zap className="w-4 h-4" />
      </button>
    </div>
  );

  return (
    <div className="font-sans">
      {/* Header */}
      <header className="fixed w-full z-50 bg-header-bg backdrop-blur-sm border-b border-border-subtle">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 rounded-lg bg-linear-to-r from-primary to-secondary flex items-center justify-center">
              <Shield className="text-white w-6 h-6" />
            </div>
            <h1 className="text-2xl font-bold gradient-text">SOLUFHUB</h1>
          </div>
          
          <nav className="hidden md:flex space-x-8">
            {['Features', 'Solutions', 'Pricing', 'Documentation'].map((item) => (
              <button key={item} className="text-text-main/70 hover:text-primary transition-colors font-medium">
                {item}
              </button>
            ))}
          </nav>

          <div className="flex items-center space-x-4">
            <div className="hidden sm:block">
              <ThemeSwitcher />
            </div>
            <button 
              onClick={() => setOpen(true)}
              className="hidden sm:block px-4 py-2 rounded-lg hover:bg-card-bg border border-transparent hover:border-border-subtle transition-colors"
            >
              Sign In
            </button>
            <button 
              onClick={() => setOpen(true)}
              className="px-6 py-2 rounded-lg bg-linear-to-r from-primary to-secondary hover:opacity-90 transition-all transform hover:scale-105 font-semibold text-white"
            >
              Get Started
            </button>
            <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-header-bg border-b border-border-subtle overflow-hidden"
            >
              <div className="flex flex-col p-4 space-y-4">
                <div className="flex justify-between items-center py-2">
                  <span className="text-sm font-medium opacity-70">Theme</span>
                  <ThemeSwitcher />
                </div>
                {['Features', 'Solutions', 'Pricing', 'Documentation'].map((item) => (
                  <button key={item} className="text-left text-text-main/70 hover:text-primary transition-colors py-2">
                    {item}
                  </button>
                ))}
                <button 
                  onClick={() => { setOpen(true); setIsMenuOpen(false); }}
                  className="text-left text-text-main/70 hover:text-primary transition-colors py-2"
                >
                  Sign In
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="lg:w-1/2"
            >
              <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6">
                Secure Web3 <span className="gradient-text">Authentication</span> for Your DApps
              </h1>
              <p className="text-xl opacity-80 mb-8 max-w-lg">
                Integrate secure authentication with multiple wallet providers in minutes. 
                Built for decentralized applications, powered by Sequence Connect.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button 
                  onClick={handleConnect}
                  className="px-8 py-4 rounded-xl bg-linear-to-r from-primary to-secondary text-white font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-300 flex items-center justify-center"
                >
                  <PlayCircle className="mr-2 w-5 h-5" /> Get Started
                </button>
                <button className="px-8 py-4 rounded-xl bg-card-bg border border-border-subtle text-text-main font-semibold hover:bg-card-bg/80 transition-colors flex items-center justify-center">
                  <BookOpen className="mr-2 w-5 h-5" /> View Docs
                </button>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="lg:w-1/2 relative"
            >
              <div className="relative">
                <div className="absolute -top-6 -right-6 w-64 h-64 bg-primary rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-floating"></div>
                <div className="absolute -bottom-6 -left-6 w-64 h-64 bg-secondary rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-floating" style={{ animationDelay: '1.5s' }}></div>
                
                <div className="relative bg-card-bg backdrop-blur-md border border-border-subtle rounded-2xl p-6 shadow-2xl">
                  <div className="flex justify-between items-center mb-6">
                    <div className="flex items-center space-x-2">
                      <div className="w-3 h-3 rounded-full bg-red-500"></div>
                      <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                      <div className="w-3 h-3 rounded-full bg-green-500"></div>
                    </div>
                    <div className="text-sm opacity-50">Wallet Connection</div>
                  </div>

                  <div 
                    id="wallet-connector" 
                    onClick={handleConnect}
                    className="bg-bg-start/50 border border-border-subtle rounded-lg p-8 cursor-pointer hover:bg-bg-start/80 transition-colors group"
                  >
                    <AnimatePresence mode="wait">
                      {connectionStatus === 'idle' && (
                        <motion.div 
                          key="idle"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          className="flex flex-col items-center justify-center h-32 text-center"
                        >
                          <Wallet className="w-12 h-12 text-primary mb-3 group-hover:scale-110 transition-transform" />
                          <p className="opacity-80 font-medium">Connect your wallet</p>
                          <p className="opacity-50 text-sm mt-1">Select a provider below</p>
                        </motion.div>
                      )}

                      {connectionStatus === 'connecting' && (
                        <motion.div 
                          key="connecting"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          className="flex flex-col items-center justify-center h-32"
                        >
                          <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-primary mb-4"></div>
                          <p className="opacity-80">Connecting to wallet...</p>
                        </motion.div>
                      )}

                      {connectionStatus === 'connected' && (
                        <motion.div 
                          key="connected"
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          className="flex flex-col items-center justify-center h-32 text-center"
                        >
                          <CheckCircle2 className="w-12 h-12 text-green-500 mb-3" />
                          <p className="text-green-500 font-medium">Successfully connected!</p>
                          <p className="opacity-50 text-sm mt-1">Connected to Ethereum Mainnet</p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 bg-bg-start/30">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Powerful Features</h2>
            <p className="opacity-60 max-w-2xl mx-auto">Everything you need to build secure, seamless web3 experiences</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { 
                icon: Shield, 
                title: 'Secure Authentication', 
                desc: 'Enterprise-grade security with support for multiple authentication methods including email, social login, and wallet-based authentication.',
                color: 'bg-blue-500/20 text-blue-500'
              },
              { 
                icon: LinkIcon, 
                title: 'Multi-Wallet Support', 
                desc: 'Connect with over 20+ supported wallets including MetaMask, Coinbase, WalletConnect, and more with a single integration.',
                color: 'bg-purple-500/20 text-purple-500'
              },
              { 
                icon: Bolt, 
                title: 'Lightning Fast', 
                desc: 'Optimized performance with minimal loading times and instant connection across supported networks and chains.',
                color: 'bg-green-500/20 text-green-500'
              }
            ].map((feature, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -5 }}
                className="wallet-card p-6 rounded-xl"
              >
                <div className={`w-12 h-12 rounded-lg flex items-center justify-center mb-4 ${feature.color}`}>
                  <feature.icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="opacity-60 leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Chain Support Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Multi-Chain Support</h2>
            <p className="opacity-60 max-w-2xl mx-auto">Connect to all major blockchains with our comprehensive chain support</p>
          </div>
          
          <div className="flex flex-wrap justify-center gap-2 mb-12">
            {CHAINS.map((chain) => (
              <span key={chain} className="chain-badge">
                {chain}
              </span>
            ))}
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {WALLET_PROVIDERS.map((wallet) => (
              <motion.div 
                key={wallet.name}
                whileHover={{ scale: 1.05 }}
                className="wallet-card p-6 rounded-xl text-center group cursor-pointer"
                onClick={() => setOpen(true)}
              >
                <div className="w-16 h-16 mx-auto mb-4 flex items-center justify-center bg-bg-start/50 border border-border-subtle rounded-lg group-hover:bg-bg-start transition-colors">
                  <wallet.icon className={`w-8 h-8 ${wallet.color}`} />
                </div>
                <h3 className="font-semibold">{wallet.name}</h3>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-4 bg-linear-to-r from-primary/10 to-secondary/10">
        <div className="container mx-auto max-w-6xl">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { label: 'Supported Wallets', value: '20+' },
              { label: 'Active Users', value: '10K+' },
              { label: 'Uptime', value: '99.9%' },
              { label: 'Support', value: '24/7' }
            ].map((stat, i) => (
              <div key={i}>
                <div className="text-4xl md:text-5xl font-bold gradient-text mb-2">{stat.value}</div>
                <div className="opacity-60 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <div className="bg-linear-to-r from-primary/20 to-secondary/20 backdrop-blur-sm border border-border-subtle rounded-2xl p-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to integrate secure authentication?</h2>
            <p className="opacity-80 mb-8 max-w-2xl mx-auto">
              Join thousands of developers building the future of Web3 applications with our powerful authentication platform.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <button 
                onClick={() => setOpen(true)}
                className="px-8 py-4 rounded-xl bg-linear-to-r from-primary to-secondary text-white font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-300"
              >
                Get Started Free
              </button>
              <button className="px-8 py-4 rounded-xl bg-card-bg border border-border-subtle text-text-main font-semibold hover:bg-card-bg/80 transition-colors">
                Schedule Demo
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border-subtle pt-12 pb-8 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div className="col-span-1 md:col-span-1">
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 rounded-lg bg-linear-to-r from-primary to-secondary flex items-center justify-center">
                  <Shield className="text-white w-5 h-5" />
                </div>
                <h3 className="text-xl font-bold">SOLUFHUB</h3>
              </div>
              <p className="opacity-60 mb-6 leading-relaxed">
                Secure Web3 authentication for the next generation of decentralized applications.
              </p>
              <div className="flex space-x-4">
                {[Twitter, Github, Discord, Send].map((Icon, i) => (
                  <a key={i} href="#" className="opacity-60 hover:text-primary transition-colors">
                    <Icon className="w-5 h-5" />
                  </a>
                ))}
              </div>
            </div>
            
            {[
              { 
                title: 'Product', 
                links: ['Features', 'Solutions', 'Pricing', 'Documentation'] 
              },
              { 
                title: 'Company', 
                links: ['About', 'Blog', 'Careers', 'Contact'] 
              },
              { 
                title: 'Legal', 
                links: ['Privacy Policy', 'Terms of Service', 'Cookie Policy', 'Compliance'] 
              }
            ].map((group, i) => (
              <div key={i}>
                <h4 className="text-lg font-semibold mb-4">{group.title}</h4>
                <ul className="space-y-2">
                  {group.links.map((link) => (
                    <li key={link}>
                      <a href="#" className="opacity-60 hover:text-primary transition-colors inline-flex items-center group">
                        <ChevronRight className="w-3 h-3 mr-1 opacity-0 group-hover:opacity-100 transition-opacity" />
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          
          <div className="border-t border-border-subtle pt-8 text-center opacity-50 text-sm">
            <p>&copy; {new Date().getFullYear()} SOLUFHUB. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default function App() {
  const [theme, setTheme] = useState<Theme>(() => {
    const saved = localStorage.getItem('solufhub-theme');
    return (saved as Theme) || 'dark';
  });

  useEffect(() => {
    const body = document.body;
    body.classList.remove('theme-light', 'theme-midnight');
    if (theme !== 'dark') {
      body.classList.add(`theme-${theme}`);
    }
    localStorage.setItem('solufhub-theme', theme);
  }, [theme]);

  const projectAccessKey = "AQAAAAAAALskswd0oF85Uulo8p-Io3qQn74"
  const waasConfigKey = "eyJwcm9qZWN0SWQiOjQ3OTA4LCJycGNTZXJ2ZXIiOiJodHRwczovL3dhYXMuc2VxdWVuY2UuYXBwIn0="
  const enableConfirmationModal = true
  const googleClientId = 'YOUR_GOOGLE_CLIENT_ID'
  const appleClientId = 'YOUR_APPLE_CLIENT_ID'
  const appleRedirectURI = 'YOUR_APP_SCHEME://auth'
  const walletConnectProjectId = 'walletConnectProjectId'

  const config = createConfig('waas', {
    projectAccessKey,
    position: "center",
    defaultTheme: "dark",
    signIn: {
      projectName: "SOLUFHUB",
    },
    defaultChainId: 421614,
    chainIds: [41, 97, 1287, 1946, 1993, 10143, 33111, 40875, 43113, 50312, 80002, 84532, 421614, 11155111, 11155420, 21000000, 37084624, 168587773, 37714555429, 33139, 42170, 660279, 42161, 40, 1868, 1482601649, 1101, 137, 10, 19011, 1284, 100, 42793, 1, 56, 81457, 8453, 8333, 43114, 28802, 6252, 5042002, 747474, 127823, 24101],
    appName: "SOLUFHUB",
    email: true,
    waasConfigKey,
    google: {
      clientId: googleClientId
    },
    apple: {
      clientId: appleClientId,
      redirectURI: appleRedirectURI
    },
    walletConnect: {
      projectId: walletConnectProjectId
    },
    coinbase: true,
    metaMask: true,
    wagmiConfig: {
      multiInjectedProviderDiscovery: false,
    },
    enableConfirmationModal
  })

  return (
    <SequenceConnect config={config}>
      <LandingPage theme={theme} setTheme={setTheme} />
    </SequenceConnect>
  );
}
