/**
 * The preset texts shown in the "Examples" row. Each one is chosen to make a
 * specific point about tokenization.
 */
export const EXAMPLE_TEXTS = [
  {
    label: "Plain English",
    text: "Tokenization is the first thing that happens to your prompt.",
  },
  {
    label: "Leading spaces",
    text: "  The leading space matters: \" word\" and \"word\" are different tokens.",
  },
  {
    label: "Contractions",
    text: "It's the model's job — isn't it? If you'd asked earlier, I'd have said yes.",
  },
  {
    label: "Numbers",
    text: "In 2024, 1,234,567 people paid $45.99 for 3 apples.",
  },
  {
    label: "Emoji & Unicode",
    text: "Ship it 🚀 — naïve café, 日本語, Ελληνικά, 🦜",
  },
  {
    label: "Code",
    text: "const greet = (name) => `Hello, ${name}!`;",
  },
  {
    label: "Rare words",
    text: "Serendipity, ebullience, and magnanimous pulchritude.",
  },
  {
    label: "Newlines",
    text: "First line\nSecond line\n\n\nFourth line",
  },
];
