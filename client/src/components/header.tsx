import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Link } from "wouter";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import portalLogoPath from "@assets/image_1750081367374.png";
import { useAccount, useDisconnect } from "wagmi";
import { useWalletConnectModal } from "@/components/wallet-connect-modal-provider";

export default function Header() {
  const [currentLanguage, setCurrentLanguage] = useState('EN');
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);
  const openWalletModal = useWalletConnectModal();
  const { address, chain, isConnected } = useAccount();
  const { disconnect } = useDisconnect();
  const shortAddress = address ? `${address.slice(0, 6)}…${address.slice(-4)}` : "";

  const handleSearch = (query: string) => {
    setSearchQuery(query);
  };

  // Close search results when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsSearchFocused(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const languages = [
    { code: 'EN', name: 'English', flag: '🇺🇸' },
    { code: 'ES', name: 'Español', flag: '🇪🇸' },
    { code: 'FR', name: 'Français', flag: '🇫🇷' },
    { code: 'DE', name: 'Deutsch', flag: '🇩🇪' },
    { code: 'IT', name: 'Italiano', flag: '🇮🇹' },
    { code: 'PT', name: 'Português', flag: '🇵🇹' },
    { code: 'RU', name: 'Русский', flag: '🇷🇺' },
    { code: 'CN', name: '中文', flag: '🇨🇳' },
    { code: 'JP', name: '日本語', flag: '🇯🇵' },
    { code: 'KR', name: '한국어', flag: '🇰🇷' },
    { code: 'AR', name: 'العربية', flag: '🇸🇦' },
    { code: 'HI', name: 'हिन्दी', flag: '🇮🇳' },
    { code: 'NL', name: 'Nederlands', flag: '🇳🇱' },
    { code: 'SV', name: 'Svenska', flag: '🇸🇪' },
    { code: 'NO', name: 'Norsk', flag: '🇳🇴' },
    { code: 'DA', name: 'Dansk', flag: '🇩🇰' },
    { code: 'FI', name: 'Suomi', flag: '🇫🇮' },
    { code: 'PL', name: 'Polski', flag: '🇵🇱' },
    { code: 'TR', name: 'Türkçe', flag: '🇹🇷' },
    { code: 'TH', name: 'ไทย', flag: '🇹🇭' },
    { code: 'VI', name: 'Tiếng Việt', flag: '🇻🇳' },
    { code: 'ID', name: 'Bahasa Indonesia', flag: '🇮🇩' },
    { code: 'MS', name: 'Bahasa Melayu', flag: '🇲🇾' },
    { code: 'HE', name: 'עברית', flag: '🇮🇱' },
    { code: 'UK', name: 'Українська', flag: '🇺🇦' },
    { code: 'CS', name: 'Čeština', flag: '🇨🇿' },
    { code: 'HU', name: 'Magyar', flag: '🇭🇺' },
    { code: 'RO', name: 'Română', flag: '🇷🇴' },
    { code: 'BG', name: 'Български', flag: '🇧🇬' },
    { code: 'HR', name: 'Hrvatski', flag: '🇭🇷' },
    { code: 'SR', name: 'Српски', flag: '🇷🇸' },
    { code: 'SK', name: 'Slovenčina', flag: '🇸🇰' },
    { code: 'SL', name: 'Slovenščina', flag: '🇸🇮' },
    { code: 'LV', name: 'Latviešu', flag: '🇱🇻' },
    { code: 'LT', name: 'Lietuvių', flag: '🇱🇹' },
    { code: 'ET', name: 'Eesti', flag: '🇪🇪' },
    { code: 'IS', name: 'Íslenska', flag: '🇮🇸' },
    { code: 'GA', name: 'Gaeilge', flag: '🇮🇪' },
    { code: 'MT', name: 'Malti', flag: '🇲🇹' },
    { code: 'CY', name: 'Cymraeg', flag: '🏴󠁧󠁢󠁷󠁬󠁳󠁿' },
    { code: 'EU', name: 'Euskera', flag: '🇪🇸' },
    { code: 'CA', name: 'Català', flag: '🇪🇸' },
    { code: 'GL', name: 'Galego', flag: '🇪🇸' },
    { code: 'BR', name: 'Português (BR)', flag: '🇧🇷' },
    { code: 'MX', name: 'Español (MX)', flag: '🇲🇽' },
    { code: 'AR_ES', name: 'Español (AR)', flag: '🇦🇷' },
    { code: 'CO', name: 'Español (CO)', flag: '🇨🇴' },
    { code: 'CL', name: 'Español (CL)', flag: '🇨🇱' },
    { code: 'PE', name: 'Español (PE)', flag: '🇵🇪' },
    { code: 'VE', name: 'Español (VE)', flag: '🇻🇪' },
    { code: 'EC', name: 'Español (EC)', flag: '🇪🇨' },
    { code: 'UY', name: 'Español (UY)', flag: '🇺🇾' },
    { code: 'PY', name: 'Español (PY)', flag: '🇵🇾' },
    { code: 'BO', name: 'Español (BO)', flag: '🇧🇴' },
    { code: 'GT', name: 'Español (GT)', flag: '🇬🇹' },
    { code: 'HN', name: 'Español (HN)', flag: '🇭🇳' },
    { code: 'NI', name: 'Español (NI)', flag: '🇳🇮' },
    { code: 'CR', name: 'Español (CR)', flag: '🇨🇷' },
    { code: 'PA', name: 'Español (PA)', flag: '🇵🇦' },
    { code: 'SV_ES', name: 'Español (SV)', flag: '🇸🇻' },
    { code: 'DO', name: 'Español (DO)', flag: '🇩🇴' },
    { code: 'CU', name: 'Español (CU)', flag: '🇨🇺' },
    { code: 'PR', name: 'Español (PR)', flag: '🇵🇷' }
  ];
  
  const handleLanguageChange = (languageCode: string) => {
    setCurrentLanguage(languageCode);
    const notification = document.createElement('div');
    notification.className = 'fixed top-20 right-4 bg-cyan-400/20 backdrop-blur-md border border-cyan-400/30 text-cyan-400 px-4 py-2 rounded-lg z-50';
    notification.textContent = 'Language selection preview — translation is not available yet.';
    document.body.appendChild(notification);
    
    setTimeout(() => {
      notification.remove();
    }, 3000);
  };

  return (
    <header className="fixed top-12 left-0 right-0 z-50 glassmorphism">
      <div className="container mx-auto px-4 md:px-6 py-4 flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center space-x-3 hover:opacity-80 transition-opacity">
          <img 
            src={portalLogoPath} 
            alt="The Portal Logo" 
            className="w-8 h-8 md:w-10 md:h-10 object-cover rounded-full border-2 border-cyan-400"
          />
          <span className="font-orbitron font-bold text-lg md:text-xl">The Portal</span>
        </Link>

        {/* Global Search Bar */}
        <div className="flex-1 max-w-md mx-2 md:mx-4 relative" ref={searchRef}>
          <div className="relative">
            <Input
              type="text"
              placeholder="Search global real estate & assets..."
              value={searchQuery}
              onChange={(e) => handleSearch(e.target.value)}
              onFocus={() => setIsSearchFocused(true)}
              className="glassmorphism border-slate-600 focus:border-cyan-400 pl-10 pr-4 text-sm w-full"
            />
            <i aria-hidden="true" className="fas fa-search absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
            {searchQuery && (
              <button
                onClick={() => {
                  setSearchQuery('');
                  setIsSearchFocused(false);
                }}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-white"
              >
                <i className="fas fa-times"></i>
              </button>
            )}
          </div>

          {/* Search Results Dropdown */}
          {isSearchFocused && searchQuery.length > 0 && (
            <div className="absolute top-full left-0 right-0 mt-2 glassmorphism border border-slate-600 rounded-lg max-h-96 overflow-y-auto z-50">
              <div className="p-4 text-center text-gray-400" role="status">
                No listings yet. Search will work when verified marketplace data is connected.
              </div>
            </div>
          )}
        </div>
        
        <nav className="hidden xl:flex items-center space-x-6">
          <Link href="/marketplace" className="hover:text-cyan-400 transition-colors text-sm">Marketplace</Link>
          <Link href="/pricing" className="hover:text-cyan-400 transition-colors text-sm">Pricing</Link>
          <Link href="/api-docs" className="hover:text-cyan-400 transition-colors text-sm">API</Link>
          <Link href="/documentation" className="hover:text-cyan-400 transition-colors text-sm">Docs</Link>
        </nav>
        
        <div className="flex items-center space-x-2 md:space-x-4">
          {/* Language Selector */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button 
                variant="outline" 
                size="sm"
                className="glassmorphism border-cyan-400/30 hover:bg-white/10 px-2 md:px-3"
              >
                <i className="fas fa-globe mr-1 md:mr-2"></i>
                <span className="hidden sm:inline text-sm">{currentLanguage}</span>
                <i className="fas fa-chevron-down ml-1 md:ml-2 text-xs"></i>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent 
              className="w-72 md:w-80 max-h-96 overflow-y-auto glassmorphism bg-slate-900/95 border-cyan-400/30"
              align="end"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-1 p-2">
                {languages.map((lang) => (
                  <DropdownMenuItem
                    key={lang.code}
                    onClick={() => handleLanguageChange(lang.code)}
                    className={`flex items-center space-x-2 md:space-x-3 p-2 md:p-3 rounded-lg cursor-pointer transition-all hover:bg-cyan-400/10 ${
                      currentLanguage === lang.code ? 'bg-cyan-400/20 text-cyan-400' : 'text-gray-300'
                    }`}
                  >
                    <span className="text-base md:text-lg">{lang.flag}</span>
                    <div className="flex flex-col">
                      <span className="font-medium text-xs md:text-sm">{lang.name}</span>
                      <span className="text-xs text-gray-500">{lang.code}</span>
                    </div>
                  </DropdownMenuItem>
                ))}
              </div>
            </DropdownMenuContent>
          </DropdownMenu>
          
          {isConnected && address && (
            <div className="hidden md:flex flex-col text-xs text-right leading-tight" aria-live="polite">
              <span className="font-medium text-cyan-200">{shortAddress}</span>
              <span className="text-gray-400">{chain?.name ?? "Unsupported network"}</span>
            </div>
          )}
          <Button
            variant="outline"
            size="sm"
            className="glassmorphism border-cyan-400/30 hover:bg-white/10 px-2 md:px-4"
            onClick={openWalletModal}
          >
            <i className="fas fa-wallet mr-1 md:mr-2"></i>
            <span className="hidden sm:inline">
              {isConnected ? "Sign in / Link" : "Connect your Wallet"}
            </span>
            <span className="sm:hidden">{isConnected ? "Sign in" : "Wallet"}</span>
          </Button>
          {isConnected && (
            <Button
              variant="ghost"
              size="sm"
              className="text-gray-300 hover:text-white px-2"
              onClick={() => disconnect()}
              aria-label="Disconnect wallet"
            >
              Disconnect
            </Button>
          )}
        </div>
      </div>
    </header>
  );
}
