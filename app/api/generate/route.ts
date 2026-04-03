import { NextRequest, NextResponse } from 'next/server';
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { gameGenre, lootTierCount, dropRatePreference, itemCategories, craftingSystem, economyModel, rarityDistribution, cosmeticVsFunctional } = body;
    const prompt = `You are an expert game systems designer. Generate a comprehensive item database and loot table design.\n\n**Inputs:**\n- Game Genre: ${gameGenre}\n- Loot Tier Count: ${lootTierCount}\n- Drop Rate Preference: ${dropRatePreference}\n- Item Categories: ${itemCategories}\n- Crafting System: ${craftingSystem}\n- Economy Model: ${economyModel}\n- Rarity Distribution: ${rarityDistribution}\n- Cosmetic vs Functional Ratio: ${cosmeticVsFunctional}\n\nGenerate a detailed markdown document:\n\n# Game Item & Loot Table Design\n\n## Item Database Overview\n- Total item count by category\n- Tier breakdown\n- Rarity curve\n\n## Loot Table Design\n- Drop rate table per tier\n- RNG mechanics\n- Bad luck protection\n\n## Item Rarity Distribution\n- Percentage breakdown per rarity\n- Drop chance per activity type\n- pity system design\n\n## Crafting Recipes\n- Basic recipes (5-8 examples)\n- Material requirements\n- Success rates and enhancement\n\n## Economy Balancing Notes\n- Gold/item sink design\n- Inflation control\n- Player economy health\n\n## Cosmetic Item Themes\n- Skin/appearance themes per tier\n- Seasonal/event items\n- Collector motivations\n\n## Progression Curve\n- Power curve per tier\n- Stat scaling\n- Time-to-power estimate\n\nFormat as clean markdown with tables where appropriate.`;
    const apiKey = process.env.DEEPSEEK_API_KEY;
    const response = await fetch('https://api.deepseek.com/v1/chat/completions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${apiKey}` },
      body: JSON.stringify({ model: 'deepseek-chat', messages: [{ role: 'user', content: prompt }], temperature: 0.7, max_tokens: 3000 }),
    });
    if (!response.ok) { const err = await response.json().catch(() => ({})); throw new Error(err.error?.message || `API error ${response.status}`); }
    const data = await response.json();
    return NextResponse.json({ output: data.choices?.[0]?.message?.content || 'No output.' });
  } catch (error: unknown) {
    return NextResponse.json({ error: error instanceof Error ? error.message : 'Failed' }, { status: 500 });
  }
}
