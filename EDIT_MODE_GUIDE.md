# 🎯 Edit Mode Guide - Conversational Text Editing

## What is Edit Mode?

Edit Mode allows you to use natural language to edit your transcribed text. Instead of retyping or using rigid commands, just describe what you want to change!

## 🚀 How to Use

### Step 1: Transcribe Some Text

1. Click the microphone
2. Say: **"Hello from the world of programming"**
3. Click the microphone to stop
4. Text appears: "Hello from the world of programming"

### Step 2: Enable Edit Mode

1. Click the **"✏️ Edit Mode"** button (appears below the transcript)
2. Button turns orange and pulses
3. Status shows: **"🎯 Edit Mode: Say how to change the text"**

### Step 3: Give Editing Instructions

1. Click the microphone again
2. Say: **"change programming to cooking"**
3. Click to stop
4. Text updates to: **"Hello from the world of cooking"**

Edit mode automatically turns off after each edit!

## 📝 Example Editing Commands

### Replace Words/Phrases
- **"change X to Y"**
  - Original: "I love cats"
  - Say: "change cats to dogs"
  - Result: "I love dogs"

- **"replace X with Y"**
  - Original: "The weather is bad"
  - Say: "replace bad with beautiful"
  - Result: "The weather is beautiful"

### Remove Content
- **"remove X"**
  - Original: "This is a very good example"
  - Say: "remove very"
  - Result: "This is a good example"

- **"delete the word X"**
  - Original: "Hello there world"
  - Say: "delete the word there"
  - Result: "Hello world"

### Add Content
- **"add X after Y"**
  - Original: "Hello world"
  - Say: "add beautiful after hello"
  - Result: "Hello beautiful world"

- **"insert X before Y"**
  - Original: "I like pizza"
  - Say: "insert really before like"
  - Result: "I really like pizza"

### Structural Changes
- **"make it shorter"**
  - Original: "This is a very long sentence with many unnecessary words that could be condensed"
  - Say: "make it shorter"
  - Result: "This sentence has unnecessary words"

- **"expand on X"**
  - Original: "I like programming"
  - Say: "expand on programming"
  - Result: "I like programming because it allows me to create and solve problems"

- **"replace the last sentence with X"**
  - Original: "Hello world. This is a test."
  - Say: "replace the last sentence with goodbye everyone"
  - Result: "Hello world. Goodbye everyone."

## ⚙️ Requirements

Edit Mode requires:
- ✅ **OpenAI API key configured** (go to Settings ⚙️)
- ✅ **Some text already transcribed**
- ✅ **Internet connection** (for LLM processing)

**Note:** AWS Bedrock doesn't work in the browser, so use OpenAI for the web app.

## 🎨 Visual Indicators

When Edit Mode is active:
- **Button**: Orange with pulsing glow
- **Status**: Shows "🎯 Edit Mode: Say how to change the text"
- **Behavior**: Next speech input is treated as an editing instruction

When Edit Mode is inactive:
- **Button**: Gray outline
- **Behavior**: Speech input is added as new text

## 💡 Tips for Best Results

1. **Be Specific**: "change programming to cooking" is better than "change it"
2. **Use Clear Language**: "replace X with Y" works better than vague instructions
3. **One Edit at a Time**: Do one edit, let it process, then do another
4. **Check the Result**: Review the edit before doing another one
5. **Turn Off Edit Mode**: Click the button again if you want to add more text instead of editing

## 🔄 Workflow Example

```
1. Dictate: "I went to the store yesterday"
   → Result: "I went to the store yesterday"

2. Enable Edit Mode (click button)
   → Button glows orange

3. Say: "change yesterday to today"
   → Result: "I went to the store today"
   → Edit Mode turns off automatically

4. Continue dictating: "and bought some milk"
   → Result: "I went to the store today and bought some milk"

5. Enable Edit Mode again
   → Button glows orange

6. Say: "change milk to bread"
   → Result: "I went to the store today and bought some bread"
```

## 🐛 Troubleshooting

### "Configure OpenAI in settings to use Edit Mode"
- **Problem**: No LLM provider configured
- **Solution**: Click ⚙️ Settings → Select OpenAI → Add API key → Save

### Edit Mode button is grayed out
- **Problem**: Either no LLM configured or no text to edit
- **Solution**:
  1. Make sure you have OpenAI API key in settings
  2. Transcribe some text first before using Edit Mode

### Edit didn't work as expected
- **Problem**: LLM misunderstood the instruction
- **Solution**:
  1. Try rephrasing more clearly
  2. Be more specific about what to change
  3. Use simpler commands like "change X to Y"

### Nothing happens when I speak
- **Problem**: Microphone not working or Edit Mode not active
- **Solution**:
  1. Check that Edit Mode button is glowing orange
  2. Make sure microphone permission is granted
  3. Check browser console for errors (F12)

## 🆚 Edit Mode vs. Regular Commands

| Feature | Edit Mode | Regular Commands |
|---------|-----------|------------------|
| Trigger | Click "Edit Mode" button | Say specific command phrase |
| Flexibility | Natural language | Fixed patterns |
| Context | Understands existing text | No context |
| Examples | "change X to Y" | "new line", "capitalize" |
| Requires LLM | Yes (OpenAI) | Only for AI commands |
| Processing | 1-3 seconds | Instant (built-in) or 1-3s (LLM) |

## 🎯 When to Use Each

**Use Edit Mode when:**
- ✅ You want to change specific words/phrases
- ✅ You need context-aware editing
- ✅ The change is complex or natural language
- ✅ You're revising existing text

**Use Regular Commands when:**
- ✅ You want to add formatting (new line, capitalize)
- ✅ You want instant response (no LLM needed)
- ✅ The command is structural (new paragraph)
- ✅ You're actively dictating, not editing

## 🎉 Advanced Examples

### Complex Replacements
Original: "The quick brown fox jumps over the lazy dog"
Edit: "replace the quick brown fox with the speedy red cat"
Result: "The speedy red cat jumps over the lazy dog"

### Multiple Changes in One Instruction
Original: "I like apples and oranges"
Edit: "change apples to bananas and oranges to grapes"
Result: "I like bananas and grapes"

### Contextual Understanding
Original: "John went to the park. He had fun."
Edit: "change he to she"
Result: "John went to the park. She had fun."
(LLM understands "he" refers to the pronoun, not the word "the")

---

**Pro Tip**: Edit Mode uses AI to understand context, so it's smart about what you're asking! It can handle ambiguity and understand references better than simple find-and-replace.

🎤 Happy editing!
