import type { Category } from '../types';

type CategoryTabsProps = {
  activeCategory: Category;
  categories: Category[];
  onSelect: (category: Category) => void;
};

export function CategoryTabs({ activeCategory, categories, onSelect }: CategoryTabsProps) {
  return (
    <div className="flex max-w-full gap-2 overflow-x-auto rounded border border-line bg-white/50 p-1">
      {categories.map((category) => {
        const isActive = category === activeCategory;

        return (
          <button
            className={isActive ? 'tab-button tab-button-active' : 'tab-button'}
            key={category}
            onClick={() => onSelect(category)}
            type="button"
          >
            {category}
          </button>
        );
      })}
    </div>
  );
}
