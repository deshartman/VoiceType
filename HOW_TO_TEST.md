# How to Test VoiceType (Running Now!)

## ✅ Current Status

**Web App is RUNNING** on http://localhost:3000/

The development server is running in the background and ready for testing.

## 🧪 Quick Test Guide

### 1. Open the Application

Open your browser and navigate to:
```
http://localhost:3000/
```

### 2. Initial Setup

When the app loads, you'll see:
- Microphone button (large circular button)
- Settings icon (⚙️) in the top right
- Status indicator

### 3. Configure Settings

Click the settings icon and configure:

**For Testing Without API Keys:**
- You can test basic speech recognition
- Voice commands that don't need AI will work
- AI commands (like "fix grammar") will show errors

**For Full Testing (Requires API Key):**
1. Click Settings (⚙️)
2. Select "OpenAI" as LLM Provider
3. Paste your OpenAI API key
4. Click Save

**Note**: AWS Bedrock doesn't work in browser - use OpenAI for web testing.

### 4. Test Speech Recognition

1. **Click the microphone button**
2. **Grant permission** when browser asks for microphone access
3. **Speak**: "Hello world"
4. **Verify**: Text appears in the transcription view
5. **Stop**: Click microphone button again

**Expected Result**: Your speech should be transcribed and displayed.

### 5. Test Voice Commands

#### Test Navigation Commands (No API Key Needed)

1. Click microphone
2. Say: "Hello world new line How are you"
3. Stop recording
4. **Expected**: Text with a line break

#### Test Formatting Commands (No API Key Needed)

1. Click microphone
2. Say: "hello world capitalize"
3. Stop recording
4. **Expected**: "Hello World" (last word capitalized)

#### Test AI Commands (Requires OpenAI API Key)

1. Configure OpenAI API key in settings
2. Click microphone
3. Say: "hey whats up make this formal"
4. Stop recording
5. **Expected**: "Hello, how are you doing?" (or similar formal version)

### 6. Test Copy to Clipboard

1. After transcribing some text
2. Click "📋 Copy to Clipboard" button
3. Paste somewhere (Cmd+V or Ctrl+V)
4. **Expected**: Your transcribed text is pasted

## 🎤 Available Commands to Test

### Navigation (Always Work)
- "new line" - Adds line break
- "new paragraph" - Adds paragraph break
- "tab" - Adds tab

### Editing (Always Work)
- "delete that" - Removes last word
- "undo" - Undoes last action

### Formatting (Always Work)
- "capitalize" - Capitalizes last word
- "all caps" - Makes last word uppercase
- "lowercase" - Makes last word lowercase

### AI-Powered (Need OpenAI Key)
- "make this formal"
- "make this casual"
- "fix grammar"
- "fix spelling"
- "simplify this"
- "expand on this"
- "make this an email"
- "make bullet points"

## 🐛 Troubleshooting

### Microphone Not Working
- Check browser permissions (allow microphone access)
- Try refreshing the page
- Check browser console (F12) for errors

### No Transcription Appearing
- Verify microphone indicator shows "Listening..."
- Check your microphone is selected in system settings
- Try speaking louder or closer to microphone

### AI Commands Not Working
- Verify OpenAI API key is configured
- Check internet connection
- Look for errors in settings or status indicator
- Open browser console (F12) to see detailed errors

### App Won't Load
- Check dev server is still running (see logs below)
- Try refreshing browser
- Clear browser cache
- Restart dev server (see commands below)

## 🔍 Checking Dev Server Status

To see if dev server is running:
```bash
# Check the output file
cat /private/tmp/claude-501/-Users-dhartman-Development-03-Personal-VoiceType/tasks/b3561ac.output

# Or check for the process
lsof -i :3000
```

## 🔄 Stopping/Restarting Dev Server

### Stop the Server
```bash
# Find and kill the process
lsof -ti :3000 | xargs kill -9
```

### Start the Server
```bash
npm run dev --workspace=@voicetype/web
```

## 📊 What to Look For

### ✅ Success Indicators
- Microphone button changes color when listening
- Status shows "Listening..." while recording
- Transcription appears in real-time (interim) then finalizes
- Commands execute and transform text
- Copy button successfully copies text

### ❌ Error Indicators
- Red error status indicator
- Error messages in status bar
- Console errors (F12 to open browser console)
- "LLM provider not configured" messages

## 🎯 Testing Checklist

- [ ] App loads in browser
- [ ] Microphone button is visible
- [ ] Settings dialog opens and closes
- [ ] Microphone permission granted
- [ ] Speech is transcribed
- [ ] "new line" command works
- [ ] "capitalize" command works
- [ ] OpenAI API key can be configured
- [ ] AI command works (with API key)
- [ ] Copy to clipboard works
- [ ] Status indicator updates correctly
- [ ] No console errors for basic usage

## 📸 Expected UI Elements

When you open http://localhost:3000/, you should see:

```
┌─────────────────────────────┐
│  VoiceType          [⚙️]    │
├─────────────────────────────┤
│                             │
│         🎤                  │
│    (Click to start)         │
│                             │
│    Status: Ready            │
│                             │
├─────────────────────────────┤
│  Transcription appears here │
│                             │
│  [📋 Copy to Clipboard]     │
├─────────────────────────────┤
│  VoiceType converts your... │
└─────────────────────────────┘
```

## 🎉 Success Criteria

You'll know it's working when:
1. You can click the microphone
2. You can speak and see text appear
3. Commands like "new line" work
4. You can copy the text
5. No critical errors appear

## 📝 Notes

- Web app uses Web Speech API (built into Chrome/Edge)
- Safari has limited Web Speech API support
- Firefox may require different APIs
- Best tested in Chrome or Edge
- OpenAI API calls may take 1-3 seconds

## 🆘 Need Help?

If you encounter issues:
1. Check browser console (F12)
2. Review TEST_RESULTS.md for build status
3. Check QUICKSTART.md for setup instructions
4. Review README.md for detailed documentation

---

**Current Dev Server**: Running on port 3000
**Last Updated**: 2026-02-02
**Status**: ✅ Ready for Testing
