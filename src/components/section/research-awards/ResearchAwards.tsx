import React, { useState, useMemo } from 'react';
import { ResearchItem as ResearchItemType } from '@/data/research-awards/types';
import ResearchItem from './ResearchItem';

interface ResearchAwardsProps {
  items: ResearchItemType[];
}

const ResearchAwards: React.FC<ResearchAwardsProps> = ({ items }) => {
  const [selectedTags, setSelectedTags] = useState<Set<string>>(new Set());
  const [searchQuery, setSearchQuery] = useState('');
  const [showAllTags, setShowAllTags] = useState(false);

  // Calculate tag counts and sort by count ascending
  const tagCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    items.forEach((item) => {
      item.tags.forEach((tag) => {
        counts[tag] = (counts[tag] || 0) + 1;
      });
    });
    return Object.entries(counts)
      .map(([tag, count]) => ({ tag, count }))
      .sort((a, b) => a.count - b.count);
  }, [items]);

  // Filter and sort items by timeDate descending, then group by year
  const groupedItems = useMemo(() => {
    // Filter items
    let filtered = items.filter((item) => {
      // Tag filter
      if (selectedTags.size > 0) {
        const hasSelectedTag = item.tags.some((tag) => selectedTags.has(tag));
        if (!hasSelectedTag) return false;
      }

      // Search filter
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const matchesTitle = item.title.toLowerCase().includes(query);
        const matchesAuthor = item.author.toLowerCase().includes(query);
        const matchesAbstract = item.abstract.toLowerCase().includes(query);
        const matchesTags = item.tags.some((tag) => tag.toLowerCase().includes(query));
        if (!matchesTitle && !matchesAuthor && !matchesAbstract && !matchesTags) {
          return false;
        }
      }

      return true;
    });

    // Sort by timeDate descending
    filtered.sort((a, b) => new Date(b.timeDate).getTime() - new Date(a.timeDate).getTime());

    // Group by year
    const groups: Record<string, ResearchItemType[]> = {};
    filtered.forEach((item) => {
      if (!groups[item.year]) {
        groups[item.year] = [];
      }
      groups[item.year].push(item);
    });

    // Convert to sorted array
    return Object.entries(groups)
      .map(([year, yearItems]) => ({ year, items: yearItems }))
      .sort((a, b) => parseInt(b.year) - parseInt(a.year));
  }, [items, selectedTags, searchQuery]);

  const toggleTag = (tag: string) => {
    const newSelected = new Set(selectedTags);
    if (newSelected.has(tag)) {
      newSelected.delete(tag);
    } else {
      newSelected.add(tag);
    }
    setSelectedTags(newSelected);
  };

  const clearAllTags = () => {
    setSelectedTags(new Set());
  };

  // Limit tags display to 4 with ellipsis
  const displayTags = tagCounts.slice(0, 4);
  const hasMoreTags = tagCounts.length > 4;

  return (
    <div className="flex flex-col h-full">
      {/* Top bar: Tags and Search */}
      <div className="flex items-center justify-between mb-6 pb-4 border-b border-gray-200">
        {/* Tags section */}
        <div className="flex flex-col gap-2">
          {/* Tags row */}
          <div className="flex items-center gap-3">
            <span className="text-sm font-semibold text-gray-500 shrink-0">Tags</span>
            <div className="flex items-center gap-2 flex-wrap max-w-[700px]">
              {showAllTags ? (
                // Expanded view: show all tags
                <>
                  {tagCounts.map(({ tag, count }) => (
                    <button
                      key={tag}
                      onClick={() => toggleTag(tag)}
                      className={`px-3 py-1 rounded-full text-xs transition-colors whitespace-nowrap ${
                        selectedTags.has(tag)
                          ? 'bg-black text-white'
                          : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                      }`}
                    >
                      {tag} ({count})
                    </button>
                  ))}
                  {hasMoreTags && (
                    <button
                      onClick={() => setShowAllTags(false)}
                      className="px-3 py-1 rounded-full text-xs bg-gray-200 text-gray-500 hover:bg-gray-300 shrink-0"
                    >
                      less
                    </button>
                  )}
                </>
              ) : (
                // Collapsed view: show first 4 tags + ellipsis
                <>
                  {displayTags.map(({ tag, count }) => (
                    <button
                      key={tag}
                      onClick={() => toggleTag(tag)}
                      className={`px-3 py-1 rounded-full text-xs transition-colors whitespace-nowrap ${
                        selectedTags.has(tag)
                          ? 'bg-black text-white'
                          : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                      }`}
                    >
                      {tag} ({count})
                    </button>
                  ))}
                  {hasMoreTags && (
                    <button
                      className="px-3 py-1 rounded-full text-xs bg-gray-100 text-gray-600 hover:bg-gray-200 whitespace-nowrap"
                      onClick={() => setShowAllTags(true)}
                    >
                      ... more
                    </button>
                  )}
                </>
              )}
              {selectedTags.size > 0 && (
                <button
                  onClick={clearAllTags}
                  className="text-xs text-gray-400 hover:text-gray-600 ml-2 shrink-0"
                >
                  Clear
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Search box */}
        <div className="flex items-center">
          <input
            type="text"
            placeholder="Search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg text-sm w-[200px] focus:outline-none focus:border-gray-400"
          />
        </div>
      </div>

      {/* Items list */}
      <div className="flex-1 overflow-y-auto">
        {groupedItems.length > 0 ? (
          groupedItems.map((group) => (
            <div key={group.year}>
              {/* Year header */}
              <div className="flex items-center mb-4">
                <h2 className="text-2xl font-bold text-black">{group.year}</h2>
              </div>
              {/* Items in this year */}
              {group.items.map((item) => (
                <ResearchItem key={item.id} item={item} />
              ))}
            </div>
          ))
        ) : (
          <div className="text-center text-gray-400 py-12">
            No items match your filter criteria
          </div>
        )}
      </div>
    </div>
  );
};

export default ResearchAwards;