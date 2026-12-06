import { useQuery } from "@tanstack/react-query";

interface CryptoData {
  id: string;
  symbol: string;
  name: string;
  current_price: number;
  price_change_percentage_24h: number | null;
}

interface CryptoPriceResponse {
  data: CryptoData[];
  fetchedAt: string;
}

export default function CryptoTicker() {
  const { data, isError, isLoading } = useQuery<CryptoPriceResponse>({
    queryKey: ["/api/crypto-prices"],
    queryFn: async ({ signal }) => {
      const response = await fetch("/api/crypto-prices", {
        credentials: "include",
        signal,
      });
      if (!response.ok) {
        throw new Error("Cryptocurrency prices are unavailable.");
      }

      const result = (await response.json()) as CryptoPriceResponse;
      if (!Array.isArray(result.data) || typeof result.fetchedAt !== "string") {
        throw new Error("Cryptocurrency price response is invalid.");
      }
      return result;
    },
    refetchInterval: 60_000,
    staleTime: 60_000,
    retry: false,
  });

  const cryptoData = data?.data ?? [];
  const fetchedAt = data?.fetchedAt ? new Date(data.fetchedAt) : null;
  const fetchedAtLabel =
    fetchedAt && Number.isFinite(fetchedAt.getTime())
      ? fetchedAt.toLocaleTimeString()
      : "time unavailable";

  if (isError || (!isLoading && cryptoData.length === 0)) {
    return (
      <div
        className="bg-gradient-to-r from-slate-800 to-slate-900 py-3 border-b border-slate-700 text-center text-sm text-gray-400"
        role="status"
        aria-live="polite"
      >
        Prices unavailable
      </div>
    );
  }

  if (isLoading || !data) {
    return (
      <div className="bg-gradient-to-r from-slate-800 to-slate-900 py-3 border-b border-slate-700 text-center text-sm text-gray-400">
        Loading cryptocurrency prices…
      </div>
    );
  }

  const renderCryptoItem = (crypto: CryptoData, index: number, keyPrefix = "") => {
    const priceChange = crypto.price_change_percentage_24h;
    const isPositive = priceChange !== null && priceChange >= 0;
    const arrowColor = isPositive ? 'text-green-400' : 'text-red-400';
    const arrowIcon = isPositive ? 'fa-arrow-up' : 'fa-arrow-down';
    const hasPrice = Number.isFinite(crypto.current_price);
    const price = hasPrice
      ? crypto.current_price < 1
        ? crypto.current_price.toFixed(6)
        : crypto.current_price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })
      : "unavailable";

    return (
      <span key={`${keyPrefix}${index}`} className="flex items-center space-x-2 bg-slate-800/50 px-3 py-1 rounded-full border border-slate-600/30">
        <i className="fas fa-coins text-cyan-400"></i>
        <span className="text-white">{crypto.symbol.toUpperCase()}: ${price}</span>
        {priceChange !== null && Number.isFinite(priceChange) ? (
          <>
            <i className={`fas ${arrowIcon} ${arrowColor}`}></i>
            <span className={arrowColor}>{Math.abs(priceChange).toFixed(2)}%</span>
          </>
        ) : (
          <span className="text-gray-400">Change unavailable</span>
        )}
      </span>
    );
  };

  return (
    <div className="bg-gradient-to-r from-slate-800 to-slate-900 border-b border-slate-700 overflow-hidden relative">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 px-4 py-1.5 border-b border-slate-700/50">
        <span className="text-cyan-400 font-orbitron font-bold text-xs">CRYPTO MARKET PRICES</span>
        <time dateTime={data.fetchedAt} className="text-right text-xs text-gray-400">
          Prices as of {fetchedAtLabel}
        </time>
      </div>
      <div className="relative overflow-hidden py-2">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-cyan-400/5 to-transparent"></div>
        <div className="flex items-center whitespace-nowrap animate-crypto-scroll">
          <div className="flex items-center space-x-12 text-sm font-medium">
          {cryptoData.map((crypto, index) => renderCryptoItem(crypto, index))}
          {/* Duplicate items for seamless loop */}
          {cryptoData.map((crypto, index) => (
            <span aria-hidden="true" key={`dup-${crypto.id}-${index}`}>
              {renderCryptoItem(crypto, index, "dup-")}
            </span>
          ))}
          </div>
        </div>
      </div>
    </div>
  );
}