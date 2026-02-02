# 🤖 Smart Automatic Editing Guide

## How It Works

VoiceType now **automatically detects** whether your speech is:
- **New content** to add, OR
- **An editing instruction** to modify existing text

**No buttons. No modes. Just speak naturally!**

## 🎯 Examples

### Example 1: Adding Content
```
You say: "Hello from the world of programming"
→ Result: "Hello from the world of programming"

You say: "it's really exciting"
→ LLM detects: NEW_CONTENT
→ Result: "Hello from the world of programming it's really exciting"
```

### Example 2: Editing Content
```
You say: "Hello from the world of programming"
→ Result: "Hello from the world of programming"

You say: "can you change programming to cooking"
→ LLM detects: EDIT_INSTRUCTION
→ Result: "Hello from the world of cooking"
```

### Example 3: Mixed Usage
```
1. "I went to the store yesterday"
   → "I went to the store yesterday"

2. "and bought some milk"
   → LLM: NEW_CONTENT
   → "I went to the store yesterday and bought some milk"

3. "change yesterday to today"
   → LLM: EDIT_INSTRUCTION
   → "I went to the store today and bought some milk"

4. "it was delicious"
   → LLM: NEW_CONTENT
   → "I went to the store today and bought some milk it was delicious"
```

## 🧠 How the LLM Decides

The LLM looks for:

### ✏️ EDIT_INSTRUCTION Indicators:
- **Editing keywords**: "change", "replace", "remove", "delete", "modify", "fix"
- **References to existing text**: "that", "it", "the last word"
- **Questions about editing**: "can you change...", "could you replace..."

### ➕ NEW_CONTENT Indicators:
- **Natural continuation** of thought
- **New information** or ideas
- **No editing keywords**
- **Doesn't reference existing text**

## 📊 Visual Feedback

After each speech input, you'll see a brief message:
- **"✏️ Text edited"** - Your instruction was detected and applied
- **"➕ Text added"** - Your speech was added as new content

## ⚙️ Requirements

Smart editing requires:
- ✅ **OpenAI API key** configured in Settings (⚙️)
- ✅ **Some existing text** to edit
- ✅ **Internet connection**

**Without LLM configured:** Speech is always added as new content (no smart detection)

## 💡 Tips for Best Results

1. **Be natural** - Speak as you normally would
2. **Use clear editing keywords** - "change X to Y" is very clear
3. **For additions, just continue talking** - No special words needed
4. **Check the feedback** - See if it detected edit vs. add correctly

## 🎨 What You'll See

When OpenAI is configured and you have text:
```
┌─────────────────────────────────────┐
│  💡 Smart editing enabled: Just say │
│  "change X to Y" or continue        │
│  dictating normally                 │
└─────────────────────────────────────┘
```

## 🔄 Complete Workflow

```
1. Dictate initial text:
   Say: "The weather is nice today"
   → Text appears

2. Continue naturally:
   Say: "and I'm going for a walk"
   → LLM: NEW_CONTENT ✅
   → Text: "The weather is nice today and I'm going for a walk"
   → Shows: "➕ Text added"

3. Edit something:
   Say: "change nice to beautiful"
   → LLM: EDIT_INSTRUCTION ✅
   → Text: "The weather is beautiful today and I'm going for a walk"
   → Shows: "✏️ Text edited"

4. Keep going:
   Say: "with my dog"
   → LLM: NEW_CONTENT ✅
   → Text: "The weather is beautiful today and I'm going for a walk with my dog"
   → Shows: "➕ Text added"
```

## 🆚 Compared to Manual Edit Mode

| Feature | Automatic Detection | Manual Edit Mode |
|---------|--------------------|--------------------|
| User action | None - just speak | Click button ON/OFF |
| Natural feel | Very natural | Requires switching modes |
| Mistakes | LLM might misclassify | Always does what you intend |
| Convenience | Maximum | Requires planning |
| Best for | Natural conversation | When unsure about detection |

## 🐛 What If It Gets It Wrong?

If the LLM misclassifies your intent:

**Thought it was an edit, but you wanted to add:**
- Just say it again more naturally
- Example: Instead of "that sounds good", say "I think that sounds good"

**Thought it was new content, but you wanted to edit:**
- Use clearer editing keywords
- Example: Instead of "make it shorter", say "change the sentence to make it shorter"

## 🎯 Editing Phrases That Work Well

These are detected as EDIT_INSTRUCTION with high accuracy:
- "change [X] to [Y]"
- "replace [X] with [Y]"
- "remove [X]"
- "delete [X]"
- "can you change [X]"
- "fix the [X]"
- "make it [shorter/longer/formal/etc]"

## ⚡ Performance

- **Intent detection**: ~0.5-1 second
- **Edit execution**: ~1-2 seconds
- **Total**: ~1.5-3 seconds per operation

The system uses low temperature (0.1) for intent detection to ensure consistent, reliable classification.

## 🎉 Benefits

✅ **No mode switching** - Just talk naturally
✅ **Context-aware** - Understands what you're referring to
✅ **Smart** - Figures out your intent automatically
✅ **Seamless** - Feels like talking to an assistant
✅ **Flexible** - Works with any phrasing

---

**Pro Tip**: The more specific your editing instructions, the better it works. "Change programming to cooking" is clearer than "make it about cooking".

🤖 The LLM is smart, but being explicit helps ensure it does exactly what you want!
