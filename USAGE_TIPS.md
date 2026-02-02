# 🎯 Usage Tips - How to Use Smart Editing

## ⚠️ Important: Stop Between Dictation and Editing

For smart editing to work correctly, you need to **stop recording** between your initial dictation and your editing command.

### ✅ Correct Usage:

```
1. Click mic → Say: "ok welcome to the world of programming" → Click to STOP
   Result: "ok welcome to the world of programming"

2. Click mic → Say: "can you change programming to cooking" → Click to STOP
   Result: "ok welcome to the world of cooking" (✏️ Text edited)
```

### ❌ Incorrect Usage:

```
Click mic → Say: "ok welcome to the world of programming no that doesn't look
right can you change it to the world of cooking" → Click to STOP

Result: All text appears together (not processed as edit)
```

## 🔄 The Workflow

Each time you **stop recording**, the system:
1. Takes your new speech
2. Looks at existing text (if any)
3. Asks LLM: "Is this new content or an edit?"
4. Applies accordingly

## 💡 Best Practices

### For Adding Content:
1. Click microphone
2. Speak your content
3. **Stop** (click microphone again)
4. Text appears

### For Editing:
1. **Stop** if currently recording
2. Click microphone
3. Say your edit command: "change X to Y"
4. **Stop**
5. Text updates

### For Continuing:
1. Click microphone
2. Continue speaking naturally
3. **Stop**
4. New content is added

## 🎯 Example Session:

```
Session 1:
User: [Clicks mic] "The weather is beautiful today" [Clicks to stop]
App: "The weather is beautiful today"

Session 2:
User: [Clicks mic] "and I'm going for a walk" [Clicks to stop]
LLM: Detects NEW_CONTENT
App: "The weather is beautiful today and I'm going for a walk" (➕ Text added)

Session 3:
User: [Clicks mic] "change beautiful to nice" [Clicks to stop]
LLM: Detects EDIT_INSTRUCTION
App: "The weather is nice today and I'm going for a walk" (✏️ Text edited)
```

## 🐛 Troubleshooting

### Everything appears as one long sentence
**Problem**: You're not stopping between recording sessions
**Solution**: Click the microphone to stop after each thought/command

### Edits don't work
**Problem**: OpenAI not configured OR not stopping between sessions
**Solution**:
1. Check Settings (⚙️) - OpenAI API key configured?
2. Make sure to stop recording before giving edit command

### Text gets duplicated
**Problem**: Speech recognition is accumulating transcripts
**Solution**: This should now be fixed - each recording session is processed separately

## ⚙️ Setup Checklist

For smart editing to work:
- [x] Using Chrome or Edge browser
- [x] Microphone permission granted
- [ ] OpenAI API key configured in Settings (⚙️)
- [ ] **Stopping between dictation and editing**

## 🎤 Voice Commands That Trigger Edits:

When you stop and say these in a new recording session:
- "change [X] to [Y]"
- "replace [X] with [Y]"
- "remove [X]"
- "delete [X]"
- "can you change..."
- "make it [shorter/longer/formal]"

## 📊 What You'll See:

After each stop, watch for:
- **"➕ Text added"** - Your speech was added as new content
- **"✏️ Text edited"** - Your command edited the existing text
- **Console logs** - Open F12 to see what the LLM detected

## 💪 Pro Tips:

1. **One thought per session** - Click, speak, stop. Click, speak, stop.
2. **Clear edit keywords** - Use "change X to Y" format
3. **Wait for processing** - Let it finish before next recording
4. **Check the feedback** - See if it detected correctly
5. **Use console logs** - F12 shows what's happening

---

**Remember: Stop recording between your dictation and edit commands!** This allows the system to process each piece of speech separately and detect your intent correctly.

🎤 Happy dictating!
