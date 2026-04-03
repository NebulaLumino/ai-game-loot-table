'use client';
import { useState } from 'react';
const fieldStyles = { label: 'block text-sm font-medium mb-1.5 text-gray-300', input: 'w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-gray-100 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all' };
const fields = [
  { name: 'gameGenre', label: 'Game Genre', placeholder: 'e.g. ARPG, MMORPG, Roguelike, FPS, Card Game', required: true },
  { name: 'lootTierCount', label: 'Loot Tier Count', placeholder: 'e.g. 5 tiers, 4 tiers (Common to Legendary)', required: true },
  { name: 'dropRatePreference', label: 'Drop Rate Preference', placeholder: 'e.g. Generous, Standard, Rare drops, Guaranteed progression', required: true },
  { name: 'itemCategories', label: 'Item Categories', placeholder: 'e.g. Weapons, Armor, Consumables, Cosmetics, Materials', required: true },
  { name: 'craftingSystem', label: 'Crafting System', placeholder: 'e.g. None, Basic crafting, Deep crafting trees, rng enhancement', required: true },
  { name: 'economyModel', label: 'Economy Model', placeholder: 'e.g. Player-driven, NPC vendor only, Hybrid, Free-market', required: true },
  { name: 'rarityDistribution', label: 'Rarity Distribution', placeholder: 'e.g. Bell curve, Linear, Weighted toward common', required: true },
  { name: 'cosmeticVsFunctional', label: 'Cosmetic vs Functional Ratio', placeholder: 'e.g. 50/50, Mostly functional, Mostly cosmetic, Purely functional', required: true },
];
export default function Home() {
  const [formData, setFormData] = useState<Record<string,string>>({});
  const [output, setOutput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const handleChange = (n: string, v: string) => setFormData(p => ({...p, [n]: v}));
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault(); setLoading(true); setError(''); setOutput('');
    try {
      const res = await fetch('/api/generate', { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify(formData) });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed');
      setOutput(data.output);
    } catch (err: unknown) { setError(err instanceof Error ? err.message : 'Error'); } finally { setLoading(false); }
  };
  return (
    <main className="min-h-screen bg-gray-950 text-gray-100">
      <div className="max-w-5xl mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-950 border border-amber-800 text-amber-300 text-sm font-medium mb-4"><span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse"/>AI-Powered</div>
          <h1 className="text-4xl font-bold text-white mb-3">Game Item & Loot Table Generator</h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">Generate comprehensive item databases, loot tables, crafting recipes, and economy balancing notes.</p>
        </div>
        <form onSubmit={handleSubmit} className="bg-gray-900 rounded-2xl border border-gray-800 p-8 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {fields.map(f => (
              <div key={f.name}><label className={fieldStyles.label}>{f.label} *</label>
                <input type="text" placeholder={f.placeholder} className={fieldStyles.input} value={formData[f.name]||''} onChange={e=>handleChange(f.name,e.target.value)} required={f.required}/>
              </div>
            ))}
          </div>
          <button type="submit" disabled={loading} className="mt-8 w-full py-3.5 px-6 rounded-xl font-semibold text-white bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-500 hover:to-orange-500 disabled:opacity-50 transition-all shadow-lg shadow-amber-900/30">
            {loading ? <span className="flex items-center justify-center gap-2"><svg className="animate-spin h-5 w-5" viewBox="0 0 24 24" fill="none"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/></svg>Generating Loot Table...</span> : 'Generate Loot Table'}
          </button>
        </form>
        {error && <div className="bg-red-950 border border-red-800 rounded-xl p-4 mb-8 text-red-300"><strong>Error:</strong> {error}</div>}
        {output && (
          <div className="bg-gray-900 rounded-2xl border border-gray-800 overflow-hidden">
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-800">
              <span className="text-sm font-medium text-gray-400">Generated Loot Table</span>
              <button onClick={()=>navigator.clipboard.writeText(output)} className="px-4 py-1.5 rounded-lg text-sm font-medium bg-gray-800 hover:bg-gray-700 text-gray-300 transition-all">Copy</button>
            </div>
            <div className="p-8 whitespace-pre-wrap text-gray-300 leading-relaxed">{output}</div>
          </div>
        )}
      </div>
    </main>
  );
}
