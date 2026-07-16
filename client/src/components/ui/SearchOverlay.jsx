import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X, TrendingUp, Clock } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useUiStore } from '../../store/uiStore';
import { productService } from '../../services/productService';

const TRENDING = ['Face Oil', 'Restore Cream', 'Purifying Bar', 'Saffron', 'Turmeric'];

const SearchOverlay = () => {
  const { searchOpen, closeSearch } = useUiStore();
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [recent, setRecent] = useState(() => JSON.parse(localStorage.getItem('siriskin_searches') || '[]'));
  const inputRef = useRef(null);
  const debounceRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (searchOpen) setTimeout(() => inputRef.current?.focus(), 100);
    else setQuery('');
  }, [searchOpen]);

  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    if (query.length < 2) { setResults([]); return; }
    debounceRef.current = setTimeout(async () => {
      try {
        const res = await productService.getProducts({ search: query, limit: 5 });
        setResults(res.data.data || []);
      } catch { setResults([]); }
    }, 300);
    return () => clearTimeout(debounceRef.current);
  }, [query]);

  const handleSearch = (term) => {
    if (!term) return;
    const updated = [term, ...recent.filter(r => r !== term)].slice(0, 5);
    setRecent(updated);
    localStorage.setItem('siriskin_searches', JSON.stringify(updated));
    closeSearch();
    navigate(`/shop?search=${encodeURIComponent(term)}`);
  };

  useEffect(() => {
    const handleKey = (e) => { if (e.key === 'Escape') closeSearch(); };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [closeSearch]);

  return (
    <AnimatePresence>
      {searchOpen && (
        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          className="fixed inset-0 bg-obsidian/95 backdrop-blur-xl z-[300] flex flex-col"
        >
          <div className="max-w-2xl mx-auto w-full px-6 pt-20 pb-10">
            {/* Input */}
            <div className="flex items-center gap-4 border-b-2 border-champagne/40 pb-3 mb-8">
              <Search size={20} className="text-champagne shrink-0" />
              <input
                ref={inputRef}
                value={query}
                onChange={e => setQuery(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handleSearch(query)}
                placeholder="Search products, ingredients..."
                className="flex-1 bg-transparent font-cormorant text-2xl text-ivory placeholder-stone/50 outline-none"
              />
              <button onClick={closeSearch} className="text-stone hover:text-champagne transition-colors">
                <X size={20} />
              </button>
            </div>

            {/* Results */}
            {results.length > 0 ? (
              <div className="space-y-1">
                {results.map(p => (
                  <button
                    key={p.id}
                    onClick={() => { closeSearch(); navigate(`/product/${p.slug}`); }}
                    className="w-full flex items-center gap-4 p-3 hover:bg-champagne/5 transition-colors text-left"
                  >
                    <img src={p.images[0]} alt={p.name} className="w-12 h-12 object-cover" />
                    <div>
                      <p className="font-cormorant text-ivory text-base">{p.name}</p>
                      <p className="font-jost text-stone text-xs">{p.subcategory}</p>
                    </div>
                    <span className="ml-auto font-cormorant text-champagne">₹{p.price.toLocaleString('en-IN')}</span>
                  </button>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-8">
                {/* Trending */}
                <div>
                  <div className="flex items-center gap-2 mb-4">
                    <TrendingUp size={13} className="text-champagne" />
                    <p className="font-jost text-[9px] tracking-[0.2em] uppercase text-champagne">Trending</p>
                  </div>
                  <ul className="space-y-3">
                    {TRENDING.map(term => (
                      <li key={term}>
                        <button onClick={() => handleSearch(term)} className="font-jost text-sm text-ivory/70 hover:text-champagne transition-colors">
                          {term}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
                {/* Recent */}
                {recent.length > 0 && (
                  <div>
                    <div className="flex items-center gap-2 mb-4">
                      <Clock size={13} className="text-stone" />
                      <p className="font-jost text-[9px] tracking-[0.2em] uppercase text-stone">Recent</p>
                    </div>
                    <ul className="space-y-3">
                      {recent.map(term => (
                        <li key={term}>
                          <button onClick={() => handleSearch(term)} className="font-jost text-sm text-ivory/50 hover:text-champagne transition-colors">
                            {term}
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default SearchOverlay;
