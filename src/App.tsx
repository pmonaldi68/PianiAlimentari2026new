import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Users, 
  ChefHat, 
  Info, 
  ChevronRight, 
  ChevronLeft,
  Moon,
  Coffee,
  Apple,
  Utensils,
  Zap,
  Droplets,
  Sun,
  X,
  ShoppingCart,
  BookOpen,
  ClipboardList,
  Search,
  Sparkles,
  Loader2,
  Beef,
  Fish,
  Egg,
  Milk,
  Leaf,
  Heart,
  ThumbsUp,
  ThumbsDown
} from 'lucide-react';
import { diets, Recipe } from './data/diets';

type Tab = 'plan' | 'recipes' | 'shopping';

interface Substitution {
  name: string;
  reason: string;
  quantity: string;
}

export default function App() {
  const [currentUserKey, setCurrentUserKey] = useState<string>('daniela');
  const [currentDay, setCurrentDay] = useState<number>(1);
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);
  const [activeTab, setActiveTab] = useState<Tab>('plan');
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});
  const [recipeSearch, setRecipeSearch] = useState<string>('');
  const [showOnlyFavorites, setShowOnlyFavorites] = useState<boolean>(false);
  const [favorites, setFavorites] = useState<Record<string, boolean>>({});
  
  // Substitution state
  const [substitutionsMap, setSubstitutionsMap] = useState<Record<string, Substitution[]>>({});
  const [fetchingSubFor, setFetchingSubFor] = useState<string | null>(null);
  const [activeSubView, setActiveSubView] = useState<{ ingredient: string, mealKey: string } | null>(null);
  const [substitutionFeedback, setSubstitutionFeedback] = useState<Record<string, 'like' | 'dislike'>>({});

  const currentUser = useMemo(() => diets[currentUserKey], [currentUserKey]);
  const dayPlan = useMemo(() => currentUser.days.find(d => d.day === currentDay) || currentUser.days[0], [currentUser, currentDay]);

  const filteredRecipes = useMemo(() => {
    let result = currentUser.recipes;
    if (recipeSearch) {
      result = result.filter(r => r.name.toLowerCase().includes(recipeSearch.toLowerCase()));
    }
    if (showOnlyFavorites) {
      result = result.filter(r => favorites[`${currentUserKey}-${r.id}`]);
    }
    return result;
  }, [currentUser.recipes, recipeSearch, showOnlyFavorites, favorites, currentUserKey]);

  const toggleFavorite = (recipeId: string | number) => {
    const key = `${currentUserKey}-${recipeId}`;
    setFavorites(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const toggleItem = (key: string) => {
    setCheckedItems(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const fetchSubstitutions = async (ingredient: string) => {
    if (substitutionsMap[ingredient]) return;
    
    setFetchingSubFor(ingredient);
    try {
      const response = await fetch('/api/substitute', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ingredient })
      });
      const data = await response.json();
      if (data.substitutions) {
        setSubstitutionsMap(prev => ({ ...prev, [ingredient]: data.substitutions }));
      }
    } catch (error) {
      console.error("Error fetching substitutions:", error);
    } finally {
      setFetchingSubFor(null);
    }
  };

  const getIngredientIcon = (name: string) => {
    const n = name.toLowerCase();
    if (n.includes('pane') || n.includes('fetta')) return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-3 h-3"><path d="M7 18V5.5C7 4.11929 8.11929 3 9.5 3V3C10.8807 3 12 4.11929 12 5.5V18" /><path d="M12 18V8.5C12 7.11929 13.1193 6 14.5 6V6C15.8807 6 17 7.11929 17 8.5V18" /><path d="M7 18h10" /><path d="M5 18h14" /></svg>;
    if (n.includes('pasta') || n.includes('spaghetti') || n.includes('ravioli')) return <Utensils className="w-3 h-3" />;
    if (n.includes('pollo') || n.includes('tacchino') || n.includes('carne') || n.includes('hamburger') || n.includes('manzo')) return <Beef className="w-3 h-3" />;
    if (n.includes('pesce') || n.includes('salmone') || n.includes('tonno') || n.includes('platessa') || n.includes('sgombro')) return <Fish className="w-3 h-3" />;
    if (n.includes('uov')) return <Egg className="w-3 h-3" />;
    if (n.includes('mele') || n.includes('pera') || n.includes('frutta') || n.includes('banan') || n.includes('kiwi')) return <Apple className="w-3 h-3" />;
    if (n.includes('insalata') || n.includes('verdura') || n.includes('zucchine') || n.includes('bieta') || n.includes('cicoria')) return <Leaf className="w-3 h-3" />;
    if (n.includes('latte') || n.includes('yogurt') || n.includes('formaggio') || n.includes('mozzarella') || n.includes('ricotta')) return <Milk className="w-3 h-3" />;
    if (n.includes('noci') || n.includes('mandorle')) return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-3 h-3"><path d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z" /><path d="M12 8v8" /><path d="M8 12h8" /></svg>;
    return <Zap className="w-3 h-3" />;
  };

  const mealIcons = {
    colazione: <Coffee className="w-5 h-5" />,
    spuntino1: <Apple className="w-5 h-5" />,
    pranzo: <Utensils className="w-5 h-5" />,
    spuntino2: <Zap className="w-5 h-5" />,
    cena: <Moon className="w-5 h-5" />,
  };

  const mealLabels = {
    colazione: "Colazione",
    spuntino1: "Spuntino Mattina",
    pranzo: "Pranzo",
    spuntino2: "Spuntino Pomeriggio",
    cena: "Cena",
  };

  const openRecipe = (recipeId: number) => {
    const recipe = currentUser.recipes.find(r => r.id === recipeId);
    if (recipe) setSelectedRecipe(recipe);
  };

  return (
    <div className={`min-h-screen bg-bento-bg text-bento-text-main font-sans pb-32 theme-${currentUserKey}`}>
      {/* Header */}
      <header className="bg-bento-card border-b border-bento-border sticky top-0 z-10 px-6 py-5">
        <div className="max-w-xl mx-auto flex items-center justify-between">
          <div>
            <h1 className="text-xl font-black tracking-tighter flex items-center gap-2">
              NUTRI<span className="text-bento-accent">PLAN</span> PRO
            </h1>
            <p className="text-[10px] font-bold text-bento-text-sub uppercase tracking-widest mt-0.5">
              {new Date().toLocaleDateString('it-IT', { weekday: 'long', day: 'numeric', month: 'long' })}
            </p>
          </div>
          <div className="flex items-center gap-1 bg-bento-border/50 p-1 rounded-xl">
            {['daniela', 'paolo'].map((key) => (
              <button
                key={key}
                onClick={() => {
                  setCurrentUserKey(key);
                  setCurrentDay(1);
                }}
                className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  currentUserKey === key 
                  ? 'bg-bento-card text-bento-accent shadow-sm' 
                  : 'text-bento-text-sub hover:text-bento-text-main'
                }`}
              >
                {key.charAt(0).toUpperCase() + key.slice(1)}
              </button>
            ))}
          </div>
        </div>
      </header>

      <main className="max-w-xl mx-auto p-6 space-y-6">
        {activeTab === 'plan' && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {/* Primary Card (Big Bento) */}
            <div className="bento-card bento-gradient text-white col-span-1 md:col-span-2 min-h-[220px] justify-end">
              <p className="bento-title text-white/70">Piano Alimentare Attivo</p>
              <div className="flex justify-between items-end">
                <div>
                  <h2 className="text-4xl font-black leading-none mb-2">{currentUser.userName}</h2>
                  <div className="flex items-center gap-3 bg-white/10 px-3 py-1.5 rounded-xl backdrop-blur-sm border border-white/10 w-fit">
                    <span className="text-xs font-black uppercase tracking-widest">Giorno {currentDay}</span>
                    <div className="w-1 h-1 rounded-full bg-white/50" />
                    <span className="text-xs font-bold opacity-80">{dayPlan.weekday}</span>
                  </div>
                </div>
                <ChefHat className="w-16 h-16 opacity-20 absolute -top-4 -right-4 rotate-12" />
                <div className="bg-white text-bento-accent p-4 rounded-3xl shadow-xl">
                  <ClipboardList className="w-8 h-8" />
                </div>
              </div>
            </div>

            {/* Day Selector (Wide Bento) */}
            <div className="bento-card col-span-1 md:col-span-2">
              <p className="bento-title">Seleziona Giorno</p>
              <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide snap-x">
                {currentUser.days.map((d, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrentDay(d.day)}
                    className={`flex-shrink-0 w-12 h-12 rounded-xl flex flex-col items-center justify-center transition-all snap-start border-2 ${
                      currentDay === d.day 
                      ? 'border-bento-accent bg-bento-accent/10 text-bento-accent shadow-sm shadow-bento-accent/10' 
                      : 'border-transparent bg-bento-card text-bento-text-sub hover:bg-bento-border/30'
                    }`}
                  >
                    <span className="text-[9px] uppercase font-black leading-none mb-0.5">{d.weekday.substring(0, 3)}</span>
                    <span className="text-sm font-black">{d.day}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Daily info (Small Bentos) */}
            <div className="bento-card justify-center items-center text-center">
              <p className="bento-title">Olio Extravergine</p>
              <div className="flex items-baseline gap-1">
                <span className="text-4xl font-black text-bento-accent">{dayPlan.oilLimit.split(' ')[0]}</span>
                <span className="text-sm font-bold text-bento-text-sub">ml</span>
              </div>
              <Droplets className="w-5 h-5 text-bento-accent/20 absolute top-6 right-6" />
            </div>

            {dayPlan.sugarLimit ? (
              <div className="bento-card justify-center items-center text-center">
                <p className="bento-title">Zucchero Max</p>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-black text-amber-500">{dayPlan.sugarLimit.split(' ')[0]}</span>
                  <span className="text-sm font-bold text-bento-text-sub">g</span>
                </div>
                <Sun className="w-5 h-5 text-amber-500/20 absolute top-6 right-6" />
              </div>
            ) : (
              <div className="bento-card justify-center p-4">
                <p className="text-[11px] text-bento-text-sub font-bold uppercase italic text-center">Nessun limite zucchero specificato</p>
              </div>
            )}

            {/* Meals List (Structured Bento) */}
            <div className="col-span-1 md:col-span-2 space-y-4">
              {(Object.keys(dayPlan.meals) as Array<keyof typeof dayPlan.meals>).map((mealKey) => (
                <div 
                  key={`${currentUserKey}-${currentDay}-${String(mealKey)}`}
                  className="bento-card group hover:border-bento-accent/30 transition-colors"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="text-bento-accent bg-bento-accent/10 p-2 rounded-xl">
                        {mealIcons[mealKey]}
                      </div>
                      <h3 className="font-black text-xs uppercase tracking-widest text-bento-text-main">{mealLabels[mealKey]}</h3>
                    </div>
                    <div className="w-1.5 h-1.5 rounded-full bg-bento-border group-hover:bg-bento-accent transition-colors" />
                  </div>
                  
                  <div className="space-y-6">
                    {dayPlan.meals[mealKey].map((option, optIndex) => (
                      <div key={optIndex} className={`${optIndex > 0 ? 'pt-6 border-t border-dashed border-bento-border' : ''}`}>
                        {dayPlan.meals[mealKey].length > 1 && (
                          <p className="text-[9px] font-black text-bento-accent mb-3 uppercase tracking-[0.2em]">OPZIONE {optIndex + 1}</p>
                        )}
                        <div className="space-y-4">
                          {option.items.map((item, itemIndex) => {
                            const itemKey = `${currentUserKey}-${currentDay}-${String(mealKey)}-${optIndex}-${itemIndex}`;
                            const isChecked = checkedItems[itemKey];

                            return (
                              <div key={itemIndex} className="relative group">
                                <div className="flex items-start justify-between gap-4">
                                  <div 
                                    className="flex items-start gap-4 cursor-pointer select-none flex-1"
                                    onClick={() => toggleItem(itemKey)}
                                  >
                                     <div className={`w-5 h-5 rounded-lg border-2 mt-0.5 flex-shrink-0 flex items-center justify-center transition-all ${
                                       isChecked 
                                       ? 'bg-bento-accent border-bento-accent text-white scale-90' 
                                       : 'bg-bento-bg border-bento-border hover:border-bento-accent/50'
                                     }`}>
                                       {isChecked && <Zap className="w-3 h-3 fill-white" />}
                                     </div>
                                     <div>
                                       <div className="flex items-center gap-2">
                                         <div className="text-bento-accent/40 group-hover:text-bento-accent transition-colors">
                                           {getIngredientIcon(item.name)}
                                         </div>
                                         <p className={`font-bold text-sm tracking-tight transition-all ${isChecked ? 'text-bento-text-sub/50 line-through' : 'text-bento-text-main'}`}>
                                           {item.name}
                                         </p>
                                       </div>
                                       <div className="flex items-center gap-2 mt-1">
                                         <p className={`text-[10px] font-black uppercase tracking-wider transition-all ${isChecked ? 'text-bento-text-sub/30' : 'text-bento-text-sub'}`}>
                                           {item.quantity}
                                         </p>
                                         {!isChecked && (
                                           <button
                                             onClick={(e) => {
                                               e.stopPropagation();
                                               fetchSubstitutions(item.name);
                                               setActiveSubView(activeSubView?.mealKey === itemKey ? null : { ingredient: item.name, mealKey: itemKey });
                                             }}
                                             className="text-[9px] font-black text-bento-accent bg-bento-accent/5 px-1.5 py-0.5 rounded uppercase flex items-center gap-1 hover:bg-bento-accent hover:text-white transition-all whitespace-nowrap"
                                           >
                                             <Sparkles className="w-2.5 h-2.5" /> Sostituisci
                                           </button>
                                         )}
                                       </div>
                                     </div>
                                  </div>
                                  
                                  {item.recipeId && (
                                    <button 
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        openRecipe(item.recipeId!);
                                      }}
                                      className={`p-2 rounded-xl border transition-all active:scale-90 ${
                                        isChecked 
                                        ? 'bg-bento-bg text-bento-text-sub/50 border-bento-border opacity-50' 
                                        : 'bg-bento-card text-bento-accent border-bento-border hover:border-bento-accent hover:shadow-sm'
                                      }`}
                                    >
                                      <ChefHat className="w-4 h-4" />
                                    </button>
                                  )}
                                </div>
                                
                                {activeSubView?.mealKey === itemKey && (
                                  <div className="relative z-20 mt-3 overflow-visible">
                                    <motion.div 
                                      initial={{ opacity: 0, height: 0 }}
                                      animate={{ opacity: 1, height: 'auto' }}
                                      className="bento-card border-bento-accent border-2 shadow-2xl bg-bento-card/50 backdrop-blur-md p-4"
                                    >
                                      <div className="flex justify-between items-center mb-3">
                                        <div className="flex items-center gap-2">
                                          <Sparkles className="w-3 h-3 text-bento-accent" />
                                          <p className="bento-title mb-0">Alternative per {item.name}</p>
                                        </div>
                                        <button onClick={(e) => { e.stopPropagation(); setActiveSubView(null); }} className="p-1 hover:bg-bento-accent/10 rounded-full transition-colors">
                                          <X className="w-4 h-4 text-bento-text-sub" />
                                        </button>
                                      </div>
                                      
                                      {fetchingSubFor === item.name ? (
                                        <div className="flex flex-col items-center py-6">
                                          <Loader2 className="w-6 h-6 text-bento-accent animate-spin mb-2" />
                                          <p className="text-[10px] font-bold text-bento-text-sub uppercase tracking-widest">IA sta pensando...</p>
                                        </div>
                                      ) : substitutionsMap[item.name] ? (
                                        <div className="space-y-3">
                                          {substitutionsMap[item.name].map((sub, idx) => (
                                            <div key={idx} className="bg-bento-bg p-3 rounded-xl border border-bento-border/50 hover:border-bento-accent/30 transition-colors">
                                              <div className="flex justify-between items-start mb-1 gap-2">
                                                <p className="font-bold text-xs text-bento-accent uppercase">{sub.name}</p>
                                                <p className="text-[9px] font-black text-bento-text-sub whitespace-nowrap bg-bento-card px-1.5 py-0.5 rounded leading-none">{sub.quantity}</p>
                                              </div>
                                              <p className="text-[10px] text-bento-text-sub leading-tight">{sub.reason}</p>
                                              
                                              <div className="flex items-center gap-3 mt-3 pt-3 border-t border-bento-border/30">
                                                <p className="text-[9px] font-bold text-bento-text-sub/60 uppercase tracking-tighter">Utile?</p>
                                                <div className="flex gap-2">
                                                  <button
                                                    onClick={(e) => {
                                                      e.stopPropagation();
                                                      const key = `${item.name}-${sub.name}`;
                                                      setSubstitutionFeedback(prev => ({ ...prev, [key]: prev[key] === 'like' ? undefined : 'like' }));
                                                    }}
                                                    className={`p-1.5 rounded-lg transition-all ${
                                                      substitutionFeedback[`${item.name}-${sub.name}`] === 'like'
                                                      ? 'bg-bento-accent text-white scale-110 shadow-sm'
                                                      : 'bg-bento-bg text-bento-text-sub hover:text-bento-accent hover:bg-bento-accent/10'
                                                    }`}
                                                  >
                                                    <ThumbsUp className="w-3 h-3" />
                                                  </button>
                                                  <button
                                                    onClick={(e) => {
                                                      e.stopPropagation();
                                                      const key = `${item.name}-${sub.name}`;
                                                      setSubstitutionFeedback(prev => ({ ...prev, [key]: prev[key] === 'dislike' ? undefined : 'dislike' }));
                                                    }}
                                                    className={`p-1.5 rounded-lg transition-all ${
                                                      substitutionFeedback[`${item.name}-${sub.name}`] === 'dislike'
                                                      ? 'bg-red-500 text-white scale-110 shadow-sm'
                                                      : 'bg-bento-bg text-bento-text-sub hover:text-red-500 hover:bg-red-500/10'
                                                    }`}
                                                  >
                                                    <ThumbsDown className="w-3 h-3" />
                                                  </button>
                                                </div>
                                              </div>
                                            </div>
                                          ))}
                                        </div>
                                      ) : (
                                        <div className="p-4 text-center">
                                          <p className="text-[10px] text-bento-text-sub italic">Nessun suggerimento trovato per questo ingrediente.</p>
                                        </div>
                                      )}
                                    </motion.div>
                                  </div>
                                )}
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {activeTab === 'recipes' && (
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            <div className="px-2">
               <h2 className="text-2xl font-black text-bento-text-main tracking-tighter">Ricettario Personale</h2>
               <p className="text-xs text-bento-text-sub font-bold uppercase tracking-widest">Esplora i piatti della tua dieta</p>
            </div>

            <div className="px-2 flex gap-2">
              <div className="relative group flex-1">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-bento-text-sub group-focus-within:text-bento-accent transition-colors" />
                <input 
                  type="text" 
                  placeholder="Cerca ricetta..."
                  value={recipeSearch}
                  onChange={(e) => setRecipeSearch(e.target.value)}
                  className="w-full bg-bento-card border border-bento-border rounded-2xl py-3 pl-12 pr-4 text-sm font-bold focus:outline-none focus:ring-2 focus:ring-bento-accent/20 focus:border-bento-accent transition-all"
                />
              </div>
              <button 
                onClick={() => setShowOnlyFavorites(!showOnlyFavorites)}
                className={`p-3 rounded-2xl border transition-all ${
                  showOnlyFavorites 
                  ? 'bg-red-500 border-red-500 text-white shadow-lg' 
                  : 'bg-bento-card border-bento-border text-bento-text-sub hover:border-red-400'
                }`}
              >
                <motion.div animate={{ scale: showOnlyFavorites ? [1, 1.2, 1] : 1 }}>
                  <Heart className={`w-5 h-5 ${showOnlyFavorites ? 'fill-current' : ''}`} />
                </motion.div>
              </button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pb-8">
              {filteredRecipes.map((recipe) => {
                const isFav = favorites[`${currentUserKey}-${recipe.id}`];
                return (
                  <div key={recipe.id} className="relative">
                    <button
                      onClick={() => setSelectedRecipe(recipe)}
                      className="w-full bento-card text-left group hover:border-bento-accent transition-all active:scale-[0.98] min-h-[120px] justify-between"
                    >
                      <div className="flex justify-between items-start">
                        <div className="bg-bento-accent/5 p-3 rounded-2xl text-bento-accent group-hover:bg-bento-accent group-hover:text-white transition-colors">
                           <ChefHat className="w-6 h-6" />
                        </div>
                        <span className="text-[10px] font-black text-bento-text-sub group-hover:text-bento-accent transition-colors">#{recipe.id}</span>
                      </div>
                      <div>
                        <h4 className="font-black text-bento-text-main text-lg leading-tight uppercase tracking-tighter group-hover:text-bento-accent transition-colors">{recipe.name}</h4>
                        <p className="text-[10px] text-bento-text-sub font-bold uppercase tracking-widest mt-1.5">{recipe.ingredients.length} Ingredienti</p>
                      </div>
                      <ChevronRight className="w-5 h-5 text-bento-border absolute bottom-6 right-6 group-hover:text-bento-accent group-hover:translate-x-1 transition-all" />
                    </button>
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleFavorite(recipe.id);
                      }}
                      className={`absolute top-4 right-12 p-2 rounded-xl border transition-all ${
                        isFav 
                        ? 'bg-red-500/10 border-red-500/20 text-red-500' 
                        : 'bg-transparent border-transparent text-bento-text-sub/30 hover:text-red-400 hover:bg-red-50'
                      }`}
                    >
                      <Heart className={`w-4 h-4 ${isFav ? 'fill-current' : ''}`} />
                    </button>
                  </div>
                );
              })}
              {filteredRecipes.length === 0 && (
                <div className="col-span-full py-12 text-center bento-card border-dashed">
                  <p className="text-bento-text-sub font-bold italic">Nessuna ricetta trovata {showOnlyFavorites ? 'nei preferiti' : ''}</p>
                </div>
              )}
            </div>
          </motion.div>
        )}

        {activeTab === 'shopping' && (
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            <div className="px-2">
               <h2 className="text-2xl font-black text-bento-text-main tracking-tighter">Lista Ingredienti</h2>
               <p className="text-xs text-bento-text-sub font-bold uppercase tracking-widest">Quello che ti serve per il ciclo</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {currentUser.shoppingList?.map((cat, i) => (
                <div key={i} className="bento-card">
                  <p className="bento-title">{cat.category}</p>
                  <div className="space-y-4">
                     {cat.items.map((item, j) => (
                       <div key={j} className="flex justify-between items-center py-2 border-b border-bento-border/30 last:border-0 group">
                          <div className="flex items-center gap-3">
                             <div className="w-5 h-5 rounded-lg border-2 border-bento-border group-hover:border-bento-accent transition-colors" />
                             <span className="text-bento-text-main font-bold uppercase tracking-tighter text-xs">{item.name}</span>
                          </div>
                          <span className="text-[9px] font-black text-bento-text-sub uppercase tracking-widest">{item.quantity}</span>
                       </div>
                     ))}
                  </div>
                </div>
              ))}
            </div>

            {!currentUser.shoppingList && (
              <div className="bento-card border-dashed py-12 items-center text-center">
                 <ClipboardList className="w-12 h-12 text-bento-border mb-4" />
                 <p className="text-bento-text-sub font-bold italic">Lista in allestimento...</p>
                 <p className="text-[9px] text-bento-border uppercase mt-2 font-black tracking-[0.2em]">Sincronizzazione in corso</p>
              </div>
            )}
          </motion.div>
        )}
      </main>

      {/* Bottom Navigation (Floating Bento) */}
      <nav className="fixed bottom-8 inset-x-6 max-w-xl mx-auto z-40">
        <div className="bg-bento-card/90 backdrop-blur-xl border border-bento-border p-2 rounded-3xl shadow-2xl flex items-center justify-between gap-2">
          <button 
            onClick={() => setActiveTab('plan')}
            className={`flex-1 py-3 px-2 rounded-2xl flex flex-col items-center gap-1 transition-all ${
              activeTab === 'plan' ? 'bg-bento-accent text-white shadow-lg shadow-bento-accent/20' : 'text-bento-text-sub hover:bg-bento-bg/50'
            }`}
          >
            <ClipboardList className="w-5 h-5" />
            <span className="text-[9px] font-black uppercase tracking-tighter">Piano</span>
          </button>
          <button 
            onClick={() => setActiveTab('recipes')}
            className={`flex-1 py-3 px-2 rounded-2xl flex flex-col items-center gap-1 transition-all ${
              activeTab === 'recipes' ? 'bg-bento-accent text-white shadow-lg shadow-bento-accent/20' : 'text-bento-text-sub hover:bg-bento-bg/50'
            }`}
          >
            <BookOpen className="w-5 h-5" />
            <span className="text-[9px] font-black uppercase tracking-tighter">Ricette</span>
          </button>
          <button 
            onClick={() => setActiveTab('shopping')}
            className={`flex-1 py-3 px-2 rounded-2xl flex flex-col items-center gap-1 transition-all ${
              activeTab === 'shopping' ? 'bg-bento-accent text-white shadow-lg shadow-bento-accent/20' : 'text-bento-text-sub hover:bg-bento-bg/50'
            }`}
          >
            <ShoppingCart className="w-5 h-5" />
            <span className="text-[9px] font-black uppercase tracking-tighter">Spesa</span>
          </button>
        </div>
      </nav>

      {/* Recipe Modal */}
      <AnimatePresence>
        {selectedRecipe && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedRecipe(null)}
              className="fixed inset-0 bg-black/70 backdrop-blur-md z-50 overflow-hidden"
            />
            <motion.div 
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 450 }}
              className="fixed inset-x-0 bottom-0 h-[85vh] bg-bento-card rounded-t-[4rem] z-[60] shadow-2xl overflow-hidden flex flex-col border-t border-bento-border/50"
            >
              <div className="h-1.5 w-16 bg-bento-border rounded-full mx-auto mt-6 mb-4 flex-shrink-0" />
              
              <div className="px-10 pb-32 pt-2 overflow-y-auto flex-1 scrollbar-hide">
                <div className="flex justify-between items-start mb-12">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                       <span className="bg-bento-accent text-white text-[9px] font-black px-3 py-1.5 rounded-xl uppercase tracking-widest border border-white/20">Scheda Ricetta #{selectedRecipe.id}</span>
                       <div className="h-px bg-bento-border flex-1" />
                    </div>
                    <div className="flex justify-between items-center pr-4">
                      <h2 className="text-4xl font-black text-bento-text-main leading-none tracking-tighter uppercase whitespace-pre-wrap">{selectedRecipe.name}</h2>
                      <button 
                        onClick={() => toggleFavorite(selectedRecipe.id)}
                        className={`p-3 rounded-2xl border transition-all ${
                          favorites[`${currentUserKey}-${selectedRecipe.id}`]
                          ? 'bg-red-500 border-red-500 text-white shadow-lg' 
                          : 'bg-bento-card border-bento-border text-bento-text-sub hover:border-red-400'
                        }`}
                      >
                        <Heart className={`w-6 h-6 ${favorites[`${currentUserKey}-${selectedRecipe.id}`] ? 'fill-current' : ''}`} />
                      </button>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-12">
                  <section className="relative">
                    <div className="absolute -left-6 top-2 w-1 h-full bg-bento-accent rounded-full opacity-20" />
                    <h3 className="bento-title mb-6">Ingredienti Necessari</h3>
                    <div className="grid grid-cols-1 gap-3">
                      {selectedRecipe.ingredients.map((ing, i) => (
                        <div key={i} className="flex justify-between items-center px-6 py-4 bg-bento-bg rounded-2xl border border-bento-border/50">
                          <span className="text-bento-text-main font-bold text-sm tracking-tight capitalize">{ing.name}</span>
                          <span className="bg-bento-card text-bento-accent text-[10px] font-black px-4 py-2 rounded-xl border border-bento-border shadow-sm uppercase tracking-widest">{ing.quantity}</span>
                        </div>
                      ))}
                    </div>
                  </section>

                  {selectedRecipe.preparation && (
                    <section className="relative">
                      <div className="absolute -left-6 top-2 w-1 h-full bg-amber-400 rounded-full opacity-20" />
                      <h3 className="bento-title mb-6 text-amber-600">Istruzioni di Preparazione</h3>
                      <div className="bg-bento-bg p-8 rounded-[2rem] text-bento-text-main leading-relaxed text-sm font-medium border border-bento-border shadow-sm italic relative">
                        <div className="absolute top-0 right-0 p-6 opacity-[0.03]">
                           <ChefHat className="w-24 h-24 text-bento-text-main" />
                        </div>
                        {selectedRecipe.preparation}
                      </div>
                    </section>
                  )}
                </div>
              </div>
              
              <div className="absolute bottom-0 inset-x-0 p-8 bg-bento-card/80 backdrop-blur-md border-t border-bento-border flex-shrink-0">
                <button 
                  onClick={() => setSelectedRecipe(null)}
                  className="w-full py-5 bg-bento-text-main text-bento-card rounded-3xl font-black uppercase tracking-widest text-xs shadow-xl active:scale-95 flex items-center justify-center gap-3"
                >
                  Chiudi <X className="w-5 h-5 text-bento-accent" />
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
