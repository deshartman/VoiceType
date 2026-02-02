# Debugging Guide - Transcription Not Working

## Current Status
I've added extensive console logging to help diagnose why transcription isn't working.

## Steps to Debug

### 1. Refresh Your Browser
- Go to http://localhost:3000/
- **Hard refresh**: Cmd+Shift+R (Mac) or Ctrl+Shift+R (Windows/Linux)
- This ensures you get the latest code with debug logging

### 2. Open Browser Console
- Press **F12** or right-click > "Inspect"
- Click on the **Console** tab
- Keep this open while testing

### 3. Click the Microphone Button
You should see console logs that look like:

```
WebSpeechRecognizer constructor called {language: "en-US", continuous: true, ...}
isAvailable: true/false
Initializing speech recognition (or) Speech recognition not available
SpeechRecognitionClass: function/undefined
Creating SpeechRecognition instance
Microphone clicked. Current state: {...}
Starting speech recognition
start() called. recognition: true/false, listening: false
Calling recognition.start()
Speech recognition started
```

### 4. Check What You See

#### ✅ If You See:
```
isAvailable: true
SpeechRecognitionClass: ƒ webkitSpeechRecognition()
Creating SpeechRecognition instance
Calling recognition.start()
Speech recognition started
```
**Good!** Speech recognition is working. Look for:
- `Speech recognition result event` when you speak
- `Emitting results:` with your transcription

#### ❌ If You See:
```
isAvailable: false
Speech recognition not available
```
**Problem:** Browser doesn't support Web Speech API
**Solution:** Use Chrome or Edge (Safari/Firefox have limited support)

#### ❌ If You See:
```
SpeechRecognitionClass: undefined
No SpeechRecognition class found
```
**Problem:** Web Speech API not available in your browser
**Solution:**
1. Make sure you're using Chrome or Edge
2. Check if you're on HTTPS or localhost (Web Speech API requires secure context)

#### ❌ If You See:
```
Error calling recognition.start(): NotAllowedError
```
**Problem:** Microphone permission denied
**Solution:**
1. Click the 🔒 or ℹ️ icon in address bar
2. Find "Microphone" permission
3. Set to "Allow"
4. Refresh page

### 5. Test Speaking
After clicking microphone:
1. Speak clearly: "Hello world"
2. Watch console for:
   - `Speech recognition result event`
   - `Emitting results: [{transcript: "hello world", ...}]`
3. Check if text appears in the app

### 6. Common Issues & Solutions

#### Issue: "isAvailable: false"
**Browser Check:**
```javascript
// Paste this in console:
console.log('SpeechRecognition:', window.SpeechRecognition);
console.log('webkitSpeechRecognition:', window.webkitSpeechRecognition);
```

If both are `undefined`:
- ❌ Wrong browser (use Chrome/Edge)
- ❌ Not HTTPS or localhost
- ❌ Browser feature disabled

#### Issue: Recognition starts but no results
If you see "Speech recognition started" but no "result event":
- Check if microphone is actually capturing (look for browser mic indicator)
- Speak louder or closer to microphone
- Check system microphone settings
- Try a different microphone

#### Issue: Results emitted but not appearing in UI
If you see "Emitting results" in console but no text in app:
- This is likely a React state update issue
- Check for errors in the component
- Look for the "Speech state changed" log

### 7. Report Back

**Copy and paste these console outputs:**

1. On page load:
   - First 5-10 log lines

2. When clicking microphone:
   - All logs from button click

3. When speaking:
   - Any "result event" or "Emitting results" logs
   - Any errors

### 8. Quick Browser Test

Paste this in console to test if Web Speech API works at all:

```javascript
const recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();
recognition.onresult = (event) => {
  console.log('Raw result:', event.results[0][0].transcript);
};
recognition.onstart = () => console.log('Started!');
recognition.onerror = (event) => console.error('Error:', event.error);
recognition.start();
console.log('Recognition object created:', recognition);
// Speak something within 5 seconds
```

If this works, then the API is available and we need to debug our wrapper.

## What I Added

1. **App.tsx**: Logs when microphone is clicked, state changes
2. **Recognizer**: Logs initialization, start, results
3. **Config memoization**: Prevents recreating recognizer constantly

## Next Steps Based on Console Output

Send me what you see in the console and I can:
- Fix browser compatibility issues
- Debug permission problems
- Fix state update issues
- Adjust logging levels

---

**Browser Compatibility Note:**
- ✅ Chrome: Full support
- ✅ Edge: Full support
- ⚠️ Safari: Partial support (may need user gesture)
- ❌ Firefox: Limited/no support (needs flags enabled)

Best tested in **Chrome** or **Edge**!
