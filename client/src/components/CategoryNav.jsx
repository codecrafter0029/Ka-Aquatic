import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';

const FishIcon = () => (
  <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M2 12c0-5 5-8 10-8s10 3 10 8-5 8-10 8-10-3-10-8z" />
    <path d="M20 12c-2 2-5 3-8 1" />
    <path d="M20 12c-2-2-5-3-8-1" />
    <circle cx="7" cy="10" r="1" fill="currentColor" />
    <path d="M2.5 12l-2-2.5v5l2-2.5z" />
  </svg>
);

const AccessoriesIcon = () => (
  <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
  </svg>
);

const ToysIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 64 64" fill="none">
  <rect x="8" y="12" width="48" height="40" rx="2" stroke="#333" stroke-width="2"/>
  <path d="M8 28C12 26 16 30 20 28C24 26 28 30 32 28C36 26 40 30 44 28C48 26 52 30 56 28V52H8V28Z" fill="#4FC3F7"/>
  <path d="M38 36C34 32 28 32 24 36C28 40 34 40 38 36Z" fill="#FF9800"/>
  <polygon points="24,36 18,32 18,40" fill="#FF9800"/>
  <circle cx="34" cy="35" r="1" fill="#000"/>
  <circle cx="46" cy="20" r="2" fill="#B3E5FC"/>
  <circle cx="50" cy="16" r="1.5" fill="#B3E5FC"/>
  <circle cx="44" cy="14" r="1" fill="#B3E5FC"/>
  <circle cx="16" cy="48" r="1.5" fill="#8D6E63"/>
  <circle cx="24" cy="50" r="1.5" fill="#8D6E63"/>
  <circle cx="32" cy="49" r="1.5" fill="#8D6E63"/>
  <circle cx="40" cy="50" r="1.5" fill="#8D6E63"/>
  <circle cx="48" cy="48" r="1.5" fill="#8D6E63"/>
</svg>
);

const NetIcon = () => (
  <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M6 3h12v12H6z" />
    <path d="M6 7h12M6 11h12M10 3v12M14 3v12M12 15v7" />
  </svg>
);

const FoodsIcon = () => (
  <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M6 2h12a2 2 0 0 1 2 2v2H4V4a2 2 0 0 1 2-2z" />
    <path d="M4 6h16v13a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V6z" />
    <circle cx="12" cy="13" r="2.5" />
    <path d="M12 10.5v5" />
  </svg>
);

const PlantsIcon = () => (
  <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22V11M12 14c1.5-1 3.5-1 5-2s1.5-4 1.5-4-3 .5-4.5 2.5-1.5 2.5-2 3.5zM12 16c-1.5-1-3.5-1-5-2s-1.5-4-1.5-4 3 .5 4.5 2.5 1.5 2.5 2 3.5z" />
  </svg>
);

const SandsIcon = () => (
  <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 20a4.5 4.5 0 0 0-4-3.5 10 10 0 0 0-8 0A4.5 4.5 0 0 0 6 20h16z" />
    <path d="M2 20h4M12 8V2M9 5l3-3 3 3" />
  </svg>
);

const FilterIcon = () => (
  <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <path d="M12 6v12M6 12h12" />
  </svg>
);

const RockIcon = () => (
  <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 3c-4.5 0-7 2.5-7 6a6.5 6.5 0 0 0 1.2 3.8C4 13.5 2.5 15.5 2.5 18c0 3 2.5 5 6 5h7c3.5 0 6-2 6-5 0-2.5-1.5-4.5-3.7-5.2A6.5 6.5 0 0 0 19 9c0-3.5-2.5-6-7-6z" />
  </svg>
);

export const CATEGORIES = [
  { id: 'fish', label: "Fish's", icon: FishIcon },
  { id: 'accessories', label: 'Accessories', icon: AccessoriesIcon },
  { id: 'toys', label: 'Fish Tanks', icon: ToysIcon },
  { id: 'net', label: 'Fish Net', icon: NetIcon },
  { id: 'foods', label: 'Fish Foods', icon: FoodsIcon },
  { id: 'plants', label: 'Live Plants', icon: PlantsIcon },
  { id: 'sands', label: 'Bio Sands', icon: SandsIcon },
  { id: 'filter', label: 'canister filler', icon: FilterIcon },
  { id: 'rocks', label: 'Nr Rocks / Sands', icon: RockIcon }
];

export const CategoryNav = () => {
  const navigate = useNavigate();
  const { categoryId } = useParams();
  
  const activeCategory = categoryId || 'all';

  const handleCategoryClick = (id) => {
    if (id === 'all') {
      navigate('/');
    } else {
      navigate(`/category/${id}`);
    }
  };

  return (
    <nav className="bg-white rounded-[30px] px-6 md:px-10 py-6 flex items-center justify-between gap-4 overflow-x-auto no-scrollbar shadow-[0_8px_24px_rgba(58, 12, 163,0.06)] hover:shadow-[0_16px_40px_rgba(58, 12, 163,0.10)] border border-[#3a0ca3]/5 transition-all duration-300">
      {/* All Categories Option */}
      <button
        onClick={() => handleCategoryClick('all')}
        className={`flex flex-col items-center gap-3 cursor-pointer shrink-0 p-2 rounded-2xl bg-transparent transition-all duration-300 min-w-[100px] border-none group ${
          activeCategory === 'all' ? 'font-extrabold text-[#2c087d]' : 'text-[#3a0ca3]'
        }`}
      >
        <div
          className={`w-[72px] h-[72px] rounded-full flex items-center justify-center transition-all duration-500 ease-out group-hover:scale-105 group-hover:-translate-y-1.5 group-hover:bg-[#3a0ca3] group-hover:text-white group-hover:shadow-[0_10px_20px_rgba(58, 12, 163,0.3)] ${
            activeCategory === 'all'
              ? 'bg-[#3a0ca3] text-white ring-4 ring-[#F0EAFF] shadow-[0_10px_20px_rgba(58, 12, 163,0.2)]'
              : 'bg-[#F0EAFF] text-[#3a0ca3]'
          }`}
        >
          <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="3" width="7" height="7" />
            <rect x="14" y="3" width="7" height="7" />
            <rect x="14" y="14" width="7" height="7" />
            <rect x="3" y="14" width="7" height="7" />
          </svg>
        </div>
        <span className="text-xs md:text-sm font-bold text-center white-space-nowrap group-hover:text-[#2c087d]">
          All Categories
        </span>
      </button>

      {CATEGORIES.map((cat) => {
        const IconComponent = cat.icon;
        const isActive = activeCategory === cat.id;
        
        return (
          <button
            key={cat.id}
            onClick={() => handleCategoryClick(cat.id)}
            className={`flex flex-col items-center gap-3 cursor-pointer shrink-0 p-2 rounded-2xl bg-transparent transition-all duration-300 min-w-[100px] border-none group ${
              isActive ? 'font-extrabold text-[#2c087d]' : 'text-[#3a0ca3]'
            }`}
          >
            <div
              className={`w-[72px] h-[72px] rounded-full flex items-center justify-center transition-all duration-500 ease-out group-hover:scale-105 group-hover:-translate-y-1.5 group-hover:bg-[#3a0ca3] group-hover:text-white group-hover:shadow-[0_10px_20px_rgba(58, 12, 163,0.3)] ${
                isActive
                  ? 'bg-[#3a0ca3] text-white ring-4 ring-[#F0EAFF] shadow-[0_10px_20px_rgba(58, 12, 163,0.2)]'
                  : 'bg-[#F0EAFF] text-[#3a0ca3]'
              }`}
            >
              <IconComponent />
            </div>
            <span className="text-xs md:text-sm font-bold text-center white-space-nowrap group-hover:text-[#2c087d]">
              {cat.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
};
export default CategoryNav;
