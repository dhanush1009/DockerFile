import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, X, Filter, SlidersHorizontal, Calendar, MapPin, Tag, TrendingUp } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

export const AdvancedSearch = ({ 
  onSearch, 
  onFilterChange,
  placeholder = "Search events...",
  suggestions = [],
  recentSearches = [],
  showFilters = true,
  filters = {}
}) => {
  const [query, setQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [selectedFilters, setSelectedFilters] = useState({
    category: [],
    location: [],
    date: "all",
    tags: []
  });
  const [showSuggestions, setShowSuggestions] = useState(false);

  useEffect(() => {
    const debounce = setTimeout(() => {
      if (query.length > 0) {
        onSearch?.(query, selectedFilters);
      }
    }, 300);

    return () => clearTimeout(debounce);
  }, [query, selectedFilters]);

  const handleClear = () => {
    setQuery("");
    setSelectedFilters({
      category: [],
      location: [],
      date: "all",
      tags: []
    });
    onSearch?.("", {});
  };

  const handleFilterToggle = (filterType, value) => {
    setSelectedFilters(prev => {
      const current = prev[filterType];
      if (Array.isArray(current)) {
        const newValue = current.includes(value)
          ? current.filter(v => v !== value)
          : [...current, value];
        const updated = { ...prev, [filterType]: newValue };
        onFilterChange?.(updated);
        return updated;
      } else {
        const updated = { ...prev, [filterType]: value };
        onFilterChange?.(updated);
        return updated;
      }
    });
  };

  const activeFilterCount = 
    selectedFilters.category.length + 
    selectedFilters.location.length + 
    selectedFilters.tags.length +
    (selectedFilters.date !== "all" ? 1 : 0);

  return (
    <div className="relative w-full max-w-3xl mx-auto">
      {/* Search Bar */}
      <div className="relative">
        <div className="relative flex items-center">
          <Search className="absolute left-4 w-5 h-5 text-gray-400 pointer-events-none" />
          
          <Input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onFocus={() => setShowSuggestions(true)}
            onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
            placeholder={placeholder}
            className="w-full pl-12 pr-32 py-6 text-lg rounded-2xl border-2 border-gray-200 dark:border-gray-700 focus:border-orange-400 dark:focus:border-orange-500 shadow-lg"
          />

          <div className="absolute right-2 flex items-center gap-2">
            {query && (
              <motion.button
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0 }}
                onClick={handleClear}
                className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
              >
                <X className="w-5 h-5 text-gray-400" />
              </motion.button>
            )}

            {showFilters && (
              <Popover open={isOpen} onOpenChange={setIsOpen}>
                <PopoverTrigger asChild>
                  <Button
                    variant="ghost"
                    className="relative px-4 py-2 rounded-lg hover:bg-orange-50 dark:hover:bg-orange-900/20"
                  >
                    <SlidersHorizontal className="w-5 h-5 mr-2" />
                    Filters
                    {activeFilterCount > 0 && (
                      <Badge className="ml-2 bg-orange-500 text-white">
                        {activeFilterCount}
                      </Badge>
                    )}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-96 p-6 glass-effect" align="end">
                  <div className="space-y-6">
                    <h3 className="font-bold text-lg">Filters</h3>

                    {/* Categories */}
                    {filters.categories && (
                      <div>
                        <label className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2 block">
                          Categories
                        </label>
                        <div className="flex flex-wrap gap-2">
                          {filters.categories.map(cat => (
                            <Badge
                              key={cat}
                              variant={selectedFilters.category.includes(cat) ? "default" : "outline"}
                              className="cursor-pointer hover:bg-orange-100 dark:hover:bg-orange-900"
                              onClick={() => handleFilterToggle("category", cat)}
                            >
                              {cat}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Date Range */}
                    <div>
                      <label className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2 block">
                        Date Range
                      </label>
                      <div className="flex flex-wrap gap-2">
                        {["all", "today", "week", "month"].map(range => (
                          <Badge
                            key={range}
                            variant={selectedFilters.date === range ? "default" : "outline"}
                            className="cursor-pointer hover:bg-orange-100 dark:hover:bg-orange-900"
                            onClick={() => handleFilterToggle("date", range)}
                          >
                            {range.charAt(0).toUpperCase() + range.slice(1)}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    {/* Locations */}
                    {filters.locations && (
                      <div>
                        <label className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2 block">
                          Location
                        </label>
                        <div className="flex flex-wrap gap-2">
                          {filters.locations.map(loc => (
                            <Badge
                              key={loc}
                              variant={selectedFilters.location.includes(loc) ? "default" : "outline"}
                              className="cursor-pointer hover:bg-orange-100 dark:hover:bg-orange-900"
                              onClick={() => handleFilterToggle("location", loc)}
                            >
                              <MapPin className="w-3 h-3 mr-1" />
                              {loc}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Clear Filters */}
                    <Button
                      variant="outline"
                      className="w-full"
                      onClick={handleClear}
                    >
                      Clear All Filters
                    </Button>
                  </div>
                </PopoverContent>
              </Popover>
            )}
          </div>
        </div>

        {/* Suggestions Dropdown */}
        <AnimatePresence>
          {showSuggestions && (suggestions.length > 0 || recentSearches.length > 0) && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="absolute top-full mt-2 w-full bg-white dark:bg-gray-800 rounded-2xl shadow-2xl border border-gray-200 dark:border-gray-700 overflow-hidden z-50"
            >
              {/* Recent Searches */}
              {recentSearches.length > 0 && (
                <div className="p-4 border-b border-gray-100 dark:border-gray-700">
                  <h4 className="text-sm font-semibold text-gray-500 dark:text-gray-400 mb-2">
                    Recent Searches
                  </h4>
                  <div className="space-y-1">
                    {recentSearches.slice(0, 3).map((search, i) => (
                      <button
                        key={i}
                        onClick={() => setQuery(search)}
                        className="w-full text-left px-3 py-2 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors flex items-center gap-2"
                      >
                        <TrendingUp className="w-4 h-4 text-gray-400" />
                        <span className="text-sm">{search}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Suggestions */}
              {suggestions.length > 0 && (
                <div className="p-4">
                  <h4 className="text-sm font-semibold text-gray-500 dark:text-gray-400 mb-2">
                    Suggestions
                  </h4>
                  <div className="space-y-1">
                    {suggestions.slice(0, 5).map((suggestion, i) => (
                      <button
                        key={i}
                        onClick={() => setQuery(suggestion)}
                        className="w-full text-left px-3 py-2 rounded-lg hover:bg-orange-50 dark:hover:bg-orange-900/20 transition-colors flex items-center gap-2"
                      >
                        <Search className="w-4 h-4 text-orange-500" />
                        <span className="text-sm">{suggestion}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Active Filters Display */}
      {activeFilterCount > 0 && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-3 flex flex-wrap gap-2"
        >
          {selectedFilters.category.map(cat => (
            <Badge key={cat} variant="secondary" className="gap-1">
              {cat}
              <X
                className="w-3 h-3 cursor-pointer"
                onClick={() => handleFilterToggle("category", cat)}
              />
            </Badge>
          ))}
          {selectedFilters.location.map(loc => (
            <Badge key={loc} variant="secondary" className="gap-1">
              <MapPin className="w-3 h-3" />
              {loc}
              <X
                className="w-3 h-3 cursor-pointer"
                onClick={() => handleFilterToggle("location", loc)}
              />
            </Badge>
          ))}
          {selectedFilters.date !== "all" && (
            <Badge variant="secondary" className="gap-1">
              <Calendar className="w-3 h-3" />
              {selectedFilters.date}
              <X
                className="w-3 h-3 cursor-pointer"
                onClick={() => handleFilterToggle("date", "all")}
              />
            </Badge>
          )}
        </motion.div>
      )}
    </div>
  );
};

export default AdvancedSearch;
