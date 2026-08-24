'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, X } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { projectsApi } from '@/lib/api';
import { ProjectCategory } from '@portfolio/shared';

const categories: { value: ProjectCategory | 'ALL'; label: string }[] = [
  { value: 'ALL', label: 'All' },
  { value: 'WEB', label: 'Web' },
  { value: 'MOBILE', label: 'Mobile' },
  { value: 'DESKTOP', label: 'Desktop' },
  { value: 'API', label: 'API/Backend' },
  { value: 'LIBRARY', label: 'Library' },
  { value: 'OTHER', label: 'Other' },
];

export function ProjectFilter({ 
  onFilterChange, 
  initialCategory 
}: { 
  onFilterChange: (category: ProjectCategory | 'ALL', techStack: string[]) => void;
  initialCategory?: ProjectCategory | 'ALL';
}) {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory | 'ALL'>(initialCategory || 'ALL');
  const [selectedTech, setSelectedTech] = useState<string[]>([]);
  const [availableTech, setAvailableTech] = useState<string[]>([]);
  const [techDropdownOpen, setTechDropdownOpen] = useState(false);
  const [categoryDropdownOpen, setCategoryDropdownOpen] = useState(false);

  useEffect(() => {
    projectsApi.techStack().then(({ techStack }) => {
      setAvailableTech(techStack.map(([tech]) => tech).slice(0, 20));
    });
  }, []);

  useEffect(() => {
    onFilterChange(selectedCategory, selectedTech);
  }, [selectedCategory, selectedTech, onFilterChange]);

  const toggleTech = (tech: string) => {
    setSelectedTech(prev => prev.includes(tech) ? prev.filter(t => t !== tech) : [...prev, tech]);
  };

  const clearFilters = () => {
    setSelectedCategory('ALL');
    setSelectedTech([]);
  };

  const hasActiveFilters = selectedCategory !== 'ALL' || selectedTech.length > 0;

  return (
    <div className="flex flex-col sm:flex-row gap-4 mb-8">
      <div className="relative flex-1">
        <Button
          variant="outline"
          className="w-full justify-between"
          onClick={() => setCategoryDropdownOpen(!categoryDropdownOpen)}
          aria-expanded={categoryDropdownOpen}
          aria-haspopup="listbox"
        >
          <span className="truncate">{categories.find(c => c.value === selectedCategory)?.label}</span>
          <ChevronDown className={`h-4 w-4 transition-transform ${categoryDropdownOpen ? 'rotate-180' : ''}`} />
        </Button>

        <AnimatePresence>
          {categoryDropdownOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="absolute z-10 top-full left-0 right-0 mt-1 bg-white dark:bg-dark-card border border-slate-200 dark:border-slate-700 rounded-lg shadow-lg py-1"
              role="listbox"
            >
              {categories.map((cat) => (
                <button
                  key={cat.value}
                  role="option"
                  aria-selected={selectedCategory === cat.value}
                  onClick={() => {
                    setSelectedCategory(cat.value);
                    setCategoryDropdownOpen(false);
                  }}
                  className={`w-full px-4 py-2 text-left text-sm transition-colors ${
                    selectedCategory === cat.value
                      ? 'bg-primary-50 text-primary-700 dark:bg-primary-900/30 dark:text-primary-400'
                      : 'text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="relative flex-1">
        <Button
          variant="outline"
          className="w-full justify-between"
          onClick={() => setTechDropdownOpen(!techDropdownOpen)}
          aria-expanded={techDropdownOpen}
          aria-haspopup="listbox"
        >
          <span className="truncate flex items-center gap-2">
            {selectedTech.length > 0 ? (
              <>
                <span className="font-medium">{selectedTech.length} selected</span>
                <span className="text-slate-400">Technologies</span>
              </>
            ) : (
              'Technologies'
            )}
          </span>
          <ChevronDown className={`h-4 w-4 transition-transform ${techDropdownOpen ? 'rotate-180' : ''}`} />
        </Button>

        <AnimatePresence>
          {techDropdownOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="absolute z-10 top-full left-0 right-0 mt-1 bg-white dark:bg-dark-card border border-slate-200 dark:border-slate-700 rounded-lg shadow-lg py-1 max-h-60 overflow-y-auto"
              role="listbox"
            >
              <div className="p-2 border-b border-slate-200 dark:border-slate-700">
                <input
                  type="text"
                  placeholder="Search technologies..."
                  className="input text-sm py-1.5"
                  onChange={(e) => {
                    // Filter logic could be added here
                  }}
                />
              </div>
              <div className="max-h-48 overflow-y-auto p-1">
                {availableTech.map((tech) => (
                  <label
                    key={tech}
                    className="flex items-center gap-2 px-3 py-2 text-sm cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
                  >
                    <input
                      type="checkbox"
                      checked={selectedTech.includes(tech)}
                      onChange={() => toggleTech(tech)}
                      className="h-4 w-4 rounded border-slate-300 text-primary-600 focus:ring-primary-500"
                    />
                    <span className="truncate">{tech}</span>
                  </label>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {hasActiveFilters && (
        <div className="flex items-center gap-2 flex-wrap">
          {selectedCategory !== 'ALL' && (
            <Badge variant="primary" className="gap-1">
              {categories.find(c => c.value === selectedCategory)?.label}
              <button
                onClick={() => setSelectedCategory('ALL')}
                className="ml-1 hover:opacity-70"
                aria-label="Remove category filter"
              >
                <X className="h-3 w-3" />
              </button>
            </Badge>
          )}
          {selectedTech.map((tech) => (
            <Badge key={tech} variant="outline" className="gap-1">
              {tech}
              <button
                onClick={() => toggleTech(tech)}
                className="ml-1 hover:opacity-70"
                aria-label={`Remove ${tech} filter`}
              >
                <X className="h-3 w-3" />
              </button>
            </Badge>
          ))}
          {hasActiveFilters && (
            <Button variant="ghost" size="sm" onClick={clearFilters}>
              Clear all
            </Button>
          )}
        </div>
      )}
    </div>
  );
}