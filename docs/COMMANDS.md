# VoiceType Commands Reference

This document lists all supported voice commands in VoiceType.

## Navigation Commands

### New Line
**Patterns:**
- "new line"
- "next line"
- "line break"

**Action:** Inserts a single line break (`\n`)

### New Paragraph
**Patterns:**
- "new paragraph"
- "next paragraph"

**Action:** Inserts a paragraph break (two line breaks: `\n\n`)

### Tab
**Patterns:**
- "tab"
- "indent"

**Action:** Inserts a tab character

## Editing Commands

### Delete Last Word
**Patterns:**
- "delete that"
- "delete last word"
- "scratch that"
- "remove last word"

**Action:** Removes the last word from the text

### Delete Last Sentence
**Patterns:**
- "delete that"
- "delete last sentence"
- "remove last sentence"

**Action:** Removes the last sentence from the text

### Undo
**Patterns:**
- "undo"
- "undo that"

**Action:** Reverts the last action

## Formatting Commands

### Capitalize
**Patterns:**
- "capitalize"
- "capitalize that"
- "cap that"
- "uppercase"

**Action:** Capitalizes the first letter of the last word

### Lowercase
**Patterns:**
- "lowercase"
- "lowercase that"

**Action:** Converts the last word to lowercase

### All Caps
**Patterns:**
- "all caps"
- "all caps that"

**Action:** Converts the last word to all uppercase letters

## LLM-Powered Commands

These commands use AI to transform your text.

### Make Formal
**Patterns:**
- "make this formal"
- "make that formal"
- "make this more formal"
- "formalize this"

**Action:** Transforms text to a formal, professional tone

**Example:**
- Input: "hey what's up"
- Output: "Hello, how are you doing?"

### Make Casual
**Patterns:**
- "make this casual"
- "make that casual"
- "make this more casual"
- "casualize this"

**Action:** Transforms text to a casual, conversational tone

**Example:**
- Input: "I am writing to inquire about..."
- Output: "I wanted to ask about..."

### Fix Grammar
**Patterns:**
- "fix grammar"
- "fix the grammar"
- "correct grammar"

**Action:** Corrects grammatical errors

**Example:**
- Input: "me and him went to store"
- Output: "He and I went to the store"

### Fix Spelling
**Patterns:**
- "fix spelling"
- "fix the spelling"
- "correct spelling"

**Action:** Corrects spelling mistakes

**Example:**
- Input: "I recieved the packge yesturday"
- Output: "I received the package yesterday"

### Simplify
**Patterns:**
- "simplify this"
- "simplify that"
- "make this simpler"

**Action:** Simplifies complex text

**Example:**
- Input: "We must endeavor to facilitate the optimization of..."
- Output: "We should try to improve..."

### Expand
**Patterns:**
- "expand this"
- "expand that"
- "expand on this"
- "elaborate on this"

**Action:** Expands and adds detail to brief text

**Example:**
- Input: "The meeting went well"
- Output: "The meeting went very well. We had productive discussions and made significant progress on the key agenda items."

### Make Email
**Patterns:**
- "make this an email"
- "turn this into an email"
- "format as email"

**Action:** Formats text as a professional email

**Example:**
- Input: "need update on project status"
- Output: "Subject: Project Status Update Request\n\nHi,\n\nI wanted to reach out to request an update on the project status.\n\nThank you,\n[Your name]"

### Make Bullet Points
**Patterns:**
- "make this bullet points"
- "turn this into bullet points"
- "bulletize this"

**Action:** Converts text into a bullet point list

**Example:**
- Input: "We need to update the website, fix the bugs, and add new features"
- Output: "• Update the website\n• Fix the bugs\n• Add new features"

### Make Professional
**Patterns:**
- "make this professional"
- "make that professional"
- "professionalize this"

**Action:** Makes text more professional and business-appropriate

**Example:**
- Input: "gonna get this done ASAP"
- Output: "I will complete this as soon as possible"

### Make Friendly
**Patterns:**
- "make this friendly"
- "make that friendly"
- "friendlier"

**Action:** Makes text more warm and approachable

**Example:**
- Input: "You must submit by Friday"
- Output: "We'd appreciate if you could submit this by Friday! Thanks!"

## Usage Tips

1. **Speak Naturally**: Commands are designed to understand natural speech patterns
2. **Pause Before Commands**: Brief pause helps distinguish commands from dictation
3. **Chain Commands**: You can use multiple commands in sequence
4. **Context Matters**: LLM commands work on the most recent text

## Examples

### Example 1: Email Composition
```
"hi team new paragraph wanted to share an update make this an email"
```

Result: Properly formatted email with greeting and structure

### Example 2: Professional Writing
```
"the thing is kinda broken and needs fixing make this professional"
```

Result: "The system is experiencing issues and requires maintenance"

### Example 3: Quick Edits
```
"the quick brown fox scratch that speedy capitalize"
```

Result: "The quick brown Speedy"

## Custom Commands

VoiceType's command system is extensible. See the developer documentation for adding custom commands.
