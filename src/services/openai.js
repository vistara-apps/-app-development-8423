import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: import.meta.env.VITE_OPENAI_API_KEY || 'demo-key',
  baseURL: "https://openrouter.ai/api/v1",
  dangerouslyAllowBrowser: true,
});

export async function generateStory(nft, prompt, tone) {
  try {
    // For demo purposes, we'll return a mock story if no API key is provided
    if (!import.meta.env.VITE_OPENAI_API_KEY || import.meta.env.VITE_OPENAI_API_KEY === 'demo-key') {
      return generateMockStory(nft, prompt, tone);
    }

    const traits = Object.entries(nft.traits)
      .map(([key, value]) => `${key}: ${value}`)
      .join(', ');

    const systemPrompt = `You are a master fantasy storyteller. Create engaging, immersive short stories (200-400 words) for NFT characters based on their traits and user prompts. The story should feel personal and unique to the character.`;

    const userPrompt = `Create a ${tone} fantasy story for an NFT character named "${nft.name}" with these traits: ${traits}. 

User's story prompt: "${prompt}"

Write a compelling short story that brings this character to life, incorporating their traits naturally into the narrative. Make it ${tone} in tone and engaging to read.`;

    const completion = await openai.chat.completions.create({
      model: "google/gemini-2.0-flash-001",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt }
      ],
      max_tokens: 600,
      temperature: 0.8,
    });

    return completion.choices[0].message.content;
  } catch (error) {
    console.error('OpenAI API error:', error);
    // Fallback to mock story if API fails
    return generateMockStory(nft, prompt, tone);
  }
}

function generateMockStory(nft, prompt, tone) {
  const storyTemplates = {
    epic: `In the realm of legends, ${nft.name} stood as a beacon of hope against the encroaching darkness. With traits that marked them as truly extraordinary - ${Object.values(nft.traits).slice(0, 3).join(', ')} - they embarked on a quest that would shake the very foundations of their world.

The adventure began when ${prompt.toLowerCase().includes('quest') ? 'an ancient prophecy' : 'fate itself'} called upon our hero. Through treacherous lands and against impossible odds, ${nft.name} wielded their unique abilities with unwavering determination.

As the final battle approached, the true power of their legendary status became clear. The enemy trembled before their might, for they faced not just a warrior, but a legend reborn. Victory was not just achieved - it was inevitable.

Thus ends another chapter in the epic saga of ${nft.name}, whose name shall echo through the ages as a symbol of courage and triumph.`,

    mysterious: `In the shadowed corners of reality, whispers spoke of ${nft.name} - a figure wrapped in enigma and possibility. Their very existence seemed to blur the lines between what was real and what dwelt in the realm of dreams.

Those who claimed to have encountered them spoke in hushed tones of their remarkable nature: ${Object.values(nft.traits).slice(0, 2).join(' and ')}. But were these merely traits, or something far more profound?

The truth, like ${nft.name} themselves, remained elusive. Some say they walk between worlds, others claim they ARE the bridge between worlds. When darkness falls and the veil grows thin, perhaps you too might catch a glimpse of this mysterious entity.

But beware - for to truly see ${nft.name} is to be forever changed by the experience. Some mysteries are meant to remain unsolved, and some legends are better left as whispers in the dark.`,

    humorous: `Meet ${nft.name}, the most delightfully chaotic character you'll ever encounter! With their distinctive ${Object.values(nft.traits)[0]} and ${Object.values(nft.traits)[1]}, they've managed to turn even the most mundane situations into comedic gold.

Just last week, ${nft.name} accidentally started what historians are now calling "The Great Pickle Incident of the Northern Realms." It all began when they misunderstood a simple quest directive and somehow ended up trying to negotiate peace between two rival kingdoms using only interpretive dance and a jar of enchanted pickles.

The results were... well, let's just say both kingdoms were laughing so hard they forgot what they were fighting about in the first place!

Now ${nft.name} is considered something of a local celebrity, though they're still banned from three taverns and one very confused dragon. But hey, that's just another Tuesday for our beloved walking chaos generator!`,

    romantic: `In a world where hearts beat in rhythm with magic itself, ${nft.name} discovered that true love was more powerful than any enchantment. Their ${Object.values(nft.traits)[0]} and ${Object.values(nft.traits)[1]} made them stand out among countless others, but it was their gentle soul that truly captivated hearts.

When destiny brought them to a moonlit garden where starlight danced on dewdrops, they met someone whose spirit sang in harmony with their own. In that moment, all the adventures, all the quests, all the legends paled in comparison to the simple magic of two hearts recognizing their other half.

Together, they wrote a love story that transcended time itself. Their bond became the stuff of fairy tales, whispered by lovers throughout the realms as proof that true love conquers all.

And so ${nft.name} learned that the greatest adventure was not in conquering kingdoms or slaying dragons, but in finding someone with whom to share all of life's beautiful moments.`,

    dark: `In the depths of a world where shadows held dominion and light was but a distant memory, ${nft.name} emerged as something far more complex than hero or villain. Their ${Object.values(nft.traits)[0]} and ${Object.values(nft.traits)[1]} marked them as one who had walked through darkness and emerged... changed.

The path they traveled was littered with moral ambiguity and difficult choices. Each decision carved deeper lines into their soul, each victory came at a price that made them question whether it was worth paying. In this realm, honor was a luxury few could afford.

When the final confrontation came, ${nft.name} stood not as a beacon of hope, but as a reflection of harsh reality. They had learned that sometimes, to save what little light remained, one must be willing to embrace the darkness.

The world they saved would never be the same, and neither would they. But perhaps that was exactly what both needed - not a perfect hero, but a flawed savior who understood that true strength comes from accepting both light and shadow within oneself.`
  };

  return storyTemplates[tone] || storyTemplates.epic;
}