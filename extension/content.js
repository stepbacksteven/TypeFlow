(() => {
  if (window.top !== window || document.getElementById("typeflow-docs-extension")) return;

  const host = document.createElement("div");
  host.id = "typeflow-docs-extension";
  host.style.cssText = "all:initial;position:fixed;right:40px;top:120px;z-index:2147483647";
  const shadow = host.attachShadow({ mode: "open" });
  shadow.innerHTML = `
    <style>
      *{box-sizing:border-box;font:14px Arial,sans-serif}
      section{position:relative;display:flex;flex-direction:column;width:354px;height:470px;min-width:min(330px,calc(100vw - 16px));min-height:min(410px,calc(100vh - 32px));max-width:min(500px,calc(100vw - 16px));max-height:min(700px,calc(100vh - 32px));resize:both;overflow:hidden;background:#fff;color:#293B40;border:1px solid #DCE7E2;border-radius:14px;box-shadow:0 12px 36px rgba(37,65,59,.16);padding:15px}
      header,.row{display:flex;justify-content:space-between;align-items:center;gap:8px}
      header{font-weight:700;margin-bottom:12px;color:#293B40;cursor:grab;user-select:none;touch-action:none}
      .brand{display:flex;align-items:center;gap:9px}
      .brand-mark{width:28px;height:28px;display:grid;place-items:center;border-radius:9px;overflow:hidden;background:#315E58;box-shadow:0 2px 5px rgba(49,94,88,.18)}
      .brand-mark svg{width:28px;height:28px;display:block}
      textarea{display:block;flex:1 1 100px;padding-right:10px;width:100%;height:auto;min-width:0;min-height:100px;max-height:none;overflow:auto;resize:none;border:1px solid #DCE7E2;border-radius:8px;padding:10px;line-height:1.5;color:#293B40;background:#FCFDFC;outline:none}
      .speech-button{display:grid;place-items:center;flex:none;width:28px;height:28px;padding:4px;margin:0;border-radius:8px;background:#EAF3EE;color:#315E58;border-color:#D5E5DB}
      .speech-button svg{display:block;width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
      .speech-button.listening{background:#FCEBE9;color:#B42318;border-color:#E9BDB8}
      .speech-button.listening:hover:not(:disabled){background:#F8DAD6;border-color:#DFA8A1}
      .speech-button:focus-visible{outline:2px solid #78A69B;outline-offset:2px}
      textarea:focus{border-color:#78A69B;box-shadow:0 0 0 2px rgba(83,139,127,.12)}
      input[type=range]{-webkit-appearance:none;appearance:none;width:min(45%,220px);min-width:110px;flex:1;height:18px;background:transparent;cursor:pointer;touch-action:pan-y}
      input[type=range]::-webkit-slider-runnable-track{height:6px;border-radius:99px;background:linear-gradient(90deg,#315E58,#8AB8A9);border:1px solid #D2E2DA}
      input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;width:16px;height:16px;margin-top:-6px;border:2px solid #fff;border-radius:50%;background:#315E58;box-shadow:0 1px 4px rgba(35,74,65,.35);transition:transform .12s,box-shadow .12s}
      input[type=range]:hover::-webkit-slider-thumb{transform:scale(1.12);box-shadow:0 0 0 4px rgba(71,127,118,.14)}
      input[type=range]::-moz-range-track{height:6px;border-radius:99px;background:linear-gradient(90deg,#315E58,#8AB8A9);border:1px solid #D2E2DA}
      input[type=range]::-moz-range-thumb{width:12px;height:12px;border:2px solid #fff;border-radius:50%;background:#315E58;box-shadow:0 1px 4px rgba(35,74,65,.35)}
      input[type=range]:focus-visible{outline:2px solid #78A69B;outline-offset:4px;border-radius:8px}
      input[type=checkbox]{-webkit-appearance:none;appearance:none;width:16px;height:16px;flex:none;margin:0;border:1.5px solid #A8BDB4;border-radius:5px;background:linear-gradient(#fff,#F4F8F5);box-shadow:inset 0 1px 2px rgba(35,74,65,.08);cursor:pointer;display:grid;place-items:center;transition:background .14s,border-color .14s,box-shadow .14s}
      input[type=checkbox]::after{content:"";width:4px;height:8px;border:solid #fff;border-width:0 2px 2px 0;transform:rotate(45deg) scale(0);margin-top:-2px;transition:transform .12s}
      input[type=checkbox]:checked{background:linear-gradient(145deg,#477F76,#315E58);border-color:#315E58;box-shadow:0 1px 4px rgba(49,94,88,.24)}
      input[type=checkbox]:checked::after{transform:rotate(45deg) scale(1)}
      input[type=checkbox]:focus-visible{outline:2px solid #78A69B;outline-offset:2px}
      input[type=checkbox]:disabled{cursor:not-allowed;opacity:.5}
      button{border:1px solid #DCE7E2;background:#F7FAF8;color:#405650;border-radius:7px;padding:8px 10px;cursor:pointer;margin:3px 3px 3px 0;transition:background .15s,border-color .15s}
      button:hover:not(:disabled){background:#E3E8E6;border-color:#BFCAC5}
      button.primary{background:#477F76;color:white;border-color:#477F76;font-weight:600}
      button.primary:hover:not(:disabled){background:#386D65;border-color:#386D65}
      button:disabled,input:disabled,textarea:disabled{opacity:.68;cursor:not-allowed}
      button:not(:disabled){cursor:pointer}
      .actions .primary{display:flex;align-items:center;justify-content:center;gap:7px}
      .play-icon{width:10px;height:10px;flex:none;fill:currentColor}
      label{font-size:12px;color:#5E716B}
      .foot{display:flex;align-items:flex-end;justify-content:space-between;gap:8px;margin-top:auto;padding-top:7px;flex:none}
      #state{flex:1;color:#71827C;font-size:10px;line-height:1.4;min-height:13px}
      .version{flex:none;white-space:nowrap;text-align:right;font-size:9.5px;color:#9AA9A3}
      .checks{display:flex;justify-content:flex-start;align-items:center;gap:8px;margin-top:7px}
      .checks label{display:flex;align-items:center;gap:4px;white-space:nowrap}
      .actions{display:flex;align-items:center;gap:5px;margin-top:8px}
      .actions button{flex:1;margin:0;padding:8px 5px;white-space:nowrap}
      .actions button.primary{flex:1.1}
      .speed-row{margin-top:5px}
    </style>
    <section id="panel">
      <header><span class="brand"><span class="brand-mark"><svg viewBox="0 0 64 64" aria-hidden="true"><path d="M15 18h34M32 18v31" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/><path d="M32 36c0-8 6-14 14-14h4" fill="none" stroke="#A9D6C8" stroke-width="5" stroke-linecap="round"/><circle cx="50" cy="22" r="3.5" fill="#A9D6C8"/></svg></span><span>TypeFlow <span style="font-weight:400;color:#83938D">for Google Docs</span></span></span><button id="speechButton" class="speech-button" type="button" aria-label="Start voice dictation" title="Start voice dictation">
          <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v4m-4 0h8"/></svg>
        </button></header>
      <textarea id="text" placeholder="Paste or type text here"></textarea>
      <div class="row speed-row"><label>Speed <b id="speedval">50</b> WPM</label><input id="speed" type="range" min="5" max="120" step="0.01" value="50" aria-label="Target words per minute"></div>
      <div class="checks"><label title="Adds short waits after commas, semicolons, colons, and sentence endings."><input id="pauses" type="checkbox"> Punctuation pauses</label></div>
      <div class="actions">
        <button class="primary" id="start"><svg class="play-icon" viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 1.4a.7.7 0 0 1 1.05-.6l7 4.5a.82.82 0 0 1 0 1.4l-7 4.5a.7.7 0 0 1-1.05-.6z"/></svg>Begin</button>
        <button id="pause">Pause</button>
        <button id="resume">Resume</button>
        <button id="stop">Reset</button>
      </div>
      <div class="foot">
        <div id="state" role="status">Click in the doc, then Begin</div>
        <div class="version" id="version"></div>
      </div>
    </section>`;

  // Bump on every update: 1.00 was the starting version, then +0.01 per update. Keep manifest.json in sync.
  const VERSION = "1.38";

  /* variation-engine:end */

  const $ = id => shadow.getElementById(id);
  $("version").textContent = "Version history " + VERSION;
  const state = value => { $("state").textContent = value; };
  let speechRecognition = null;
  let speechListening = false;
  let speechBaseText = "";
  let speechFinalText = "";
  let speechInterimText = "";
  let speechLastRenderedValue = "";
  let speechRestartTimer = null;
  let speechRetryDelay = 500;
  let speechPauseTimer = null;
  let speechLastFinalAt = 0;
  const speechButton = $("speechButton");
  const microphoneIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v4m-4 0h8"/></svg>';
  const stopMicrophoneIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v4m-4 0h8M4 4l16 16"/></svg>';
  const setSpeechButton = listening => {
    speechButton.classList.toggle("listening", listening);
    speechButton.innerHTML = listening ? stopMicrophoneIcon : microphoneIcon;
    speechButton.setAttribute("aria-label", listening ? "Stop voice dictation" : "Start voice dictation");
    speechButton.title = listening ? "Stop voice dictation" : "Start voice dictation";
  };
  const cleanSpeechTranscript = transcript => transcript
    .replace(/\b(?:um+|uh+|erm+|hmm+)\b[, ]*/gi, " ")
    .replace(/\s+/g, " ")
    .trim();
  const addSpeechPunctuation = punctuation => {
    const trimmed = speechFinalText.trimEnd();
    if (trimmed && !/[.!?…]$/.test(trimmed)) speechFinalText = trimmed + punctuation + " ";
  };
  const scheduleSpeechPunctuation = () => {
    if (speechPauseTimer !== null) clearTimeout(speechPauseTimer);
    speechPauseTimer = setTimeout(() => {
      speechPauseTimer = null;
      addSpeechPunctuation(".");
      renderSpeechText();
    }, 1250);
  };
  const renderSpeechText = () => {
    const recognizedText = speechFinalText + speechInterimText;
    const separator = speechBaseText && recognizedText && !/\s$/.test(speechBaseText) ? " " : "";
    const value = speechBaseText + separator + recognizedText;
    $("text").value = value;
    speechLastRenderedValue = value;
  };
  const scheduleSpeechRestart = delay => {
    if (!speechListening || speechRestartTimer !== null) return;
    speechRestartTimer = setTimeout(() => {
      speechRestartTimer = null;
      if (!speechListening || !speechRecognition) return;
      try {
        speechRecognition.start();
      } catch (error) {
        if (error.name === "InvalidStateError") {
          scheduleSpeechRestart(Math.min(2000, speechRetryDelay));
          return;
        }
        state("Could not restart voice recognition: " + error.message);
        scheduleSpeechRestart(Math.min(8000, speechRetryDelay));
      }
      speechRetryDelay = Math.min(8000, Math.round(speechRetryDelay * 1.7));
    }, delay);
  };
  const stopSpeechRecognition = () => {
    speechListening = false;
    if (speechRestartTimer !== null) clearTimeout(speechRestartTimer);
    speechRestartTimer = null;
    if (speechPauseTimer !== null) clearTimeout(speechPauseTimer);
    speechPauseTimer = null;
    if (speechInterimText.trim()) {
      const interim = cleanSpeechTranscript(speechInterimText);
      if (interim) {
        if (speechFinalText && !/\s$/.test(speechFinalText) && !/^[,.;:!?]/.test(interim)) speechFinalText += " ";
        speechFinalText += interim;
      }
      speechInterimText = "";
    }
    addSpeechPunctuation(".");
    renderSpeechText();
    try { speechRecognition?.stop(); } catch {}
    setSpeechButton(false);
  };
  speechButton.addEventListener("click", () => {
    if (speechListening) {
      stopSpeechRecognition();
      state("Voice dictation stopped. Press Begin to type your text.");
      return;
    }
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      state("Speech recognition is not supported in this browser.");
      return;
    }
    try {
      speechRecognition = new SpeechRecognition();
      speechRecognition.continuous = true;
      speechRecognition.interimResults = true;
      speechRecognition.maxAlternatives = 1;
      speechRecognition.lang = navigator.language || "en-CA";
      speechBaseText = $("text").value;
      speechFinalText = "";
      speechInterimText = "";
      speechLastRenderedValue = speechBaseText;
      speechLastFinalAt = 0;
      if (speechPauseTimer !== null) clearTimeout(speechPauseTimer);
      speechPauseTimer = null;
      speechRetryDelay = 500;
      speechListening = true;
      speechRecognition.onstart = () => {
        speechRetryDelay = 500;
        setSpeechButton(true);
        state("Listening. Speak naturally. Press the red microphone button to stop.");
      };
      speechRecognition.onresult = event => {
        for (let i = event.resultIndex; i < event.results.length; i++) {
          const result = event.results[i];
          const transcript = result[0]?.transcript || "";
          if (result.isFinal) {
            const now = Date.now();
            const pauseLength = speechLastFinalAt ? now - speechLastFinalAt : 0;
            if (speechFinalText.trim() && pauseLength >= 650) {
              addSpeechPunctuation(pauseLength >= 1250 ? "." : ",");
            }
            const cleanedTranscript = cleanSpeechTranscript(transcript);
            if (cleanedTranscript) {
              if (speechFinalText && !/\s$/.test(speechFinalText) && !/^[,.;:!?]/.test(cleanedTranscript)) speechFinalText += " ";
              speechFinalText += cleanedTranscript;
            }
            speechInterimText = "";
            speechLastFinalAt = now;
            scheduleSpeechPunctuation();
          } else {
            if (speechPauseTimer !== null) clearTimeout(speechPauseTimer);
            speechPauseTimer = null;
            speechInterimText = cleanSpeechTranscript(transcript);
          }
        }
        renderSpeechText();
      };
      speechRecognition.onerror = event => {
        const fatalErrors = ["not-allowed", "service-not-allowed", "audio-capture"];
        if (fatalErrors.includes(event.error)) {
          stopSpeechRecognition();
          const messages = {
            "not-allowed": "Microphone access was blocked. Allow microphone access and try again.",
            "service-not-allowed": "Speech recognition is unavailable for this browser.",
            "audio-capture": "No microphone was found. Check your microphone connection."
          };
          state(messages[event.error]);
          return;
        }
        if (event.error === "network") {
          state("Voice recognition connection interrupted. Reconnecting...");
          speechRetryDelay = Math.max(1500, speechRetryDelay);
        } else if (event.error === "no-speech") {
          state("Still listening. Speak when ready.");
        } else if (event.error !== "aborted") {
          state("Voice recognition issue. Reconnecting...");
        }
      };
      speechRecognition.onend = () => {
        if (!speechListening) return;
        setSpeechButton(true);
        state("Reconnecting microphone...");
        scheduleSpeechRestart(speechRetryDelay);
      };
      speechRecognition.start();
    } catch (error) {
      stopSpeechRecognition();
      state("Could not start voice dictation: " + error.message);
    }
  });
  // Editing the text box while dictation is active updates the insertion point.
  // It does not stop recognition, and later speech continues after the edited text.
  $("text").addEventListener("input", () => {
    if (!speechListening || $("text").value === speechLastRenderedValue) return;
    speechBaseText = $("text").value;
    speechFinalText = "";
    speechInterimText = "";
    speechLastFinalAt = 0;
    if (speechPauseTimer !== null) clearTimeout(speechPauseTimer);
    speechPauseTimer = null;
    speechLastRenderedValue = speechBaseText;
  });
  let sourceIndex = 0;
  let running = false;
  let paused = false;
  let timer = null;
  let attached = false;
  let activeEditor = null;
  let sending = false;
  let targetWpm = Number($("speed").value);
  let settingsReady = false;
  const settingIds = ["speed", "pauses"];
  const saveSettings = () => {
    if (!settingsReady || !chrome.storage?.local) return;
    const settings = {};
    for (const id of settingIds) settings[id] = id === "speed" ? targetWpm : $(id).checked;
    chrome.storage.local.set({ typeflowSettings: settings });
  };

  // Prevent toolbar buttons from moving the Docs caret.
  shadow.addEventListener("mousedown", event => {
    if (event.target instanceof HTMLButtonElement) event.preventDefault();
  });


  // Drag the toolbar by its header, or move the reopen button when the toolbar is hidden.
  const makeDraggable = handle => {
    let startX = 0, startY = 0, originX = 0, originY = 0, active = false;
    handle.addEventListener("pointerdown", event => {
      if (handle === $("panel").querySelector("header") && event.target.closest("button")) return;
      if (event.button !== 0) return;
      const rect = host.getBoundingClientRect();
      startX = event.clientX; startY = event.clientY;
      originX = rect.left; originY = rect.top; active = true;
      host.style.left = originX + "px"; host.style.top = originY + "px"; host.style.right = "auto";
      handle.setPointerCapture(event.pointerId);
      event.preventDefault();
    });
    handle.addEventListener("pointermove", event => {
      if (!active) return;
      const dx = event.clientX - startX, dy = event.clientY - startY;
      const maxX = Math.max(8, window.innerWidth - host.offsetWidth - 8);
      const maxY = Math.max(8, window.innerHeight - Math.min(host.offsetHeight, window.innerHeight - 16) - 8);
      host.style.left = Math.max(8, Math.min(maxX, originX + dx)) + "px";
      host.style.top = Math.max(8, Math.min(maxY, originY + dy)) + "px";
    });
    const endDrag = event => {
      if (!active) return;
      active = false;
      if (handle.hasPointerCapture(event.pointerId)) handle.releasePointerCapture(event.pointerId);
    };
    handle.addEventListener("pointerup", endDrag);
    handle.addEventListener("pointercancel", endDrag);
  };
  makeDraggable($("panel").querySelector("header"));

  // The text area fills the remaining vertical space while the panel remains resizable.
  const fitPanelToContent = () => {
    const panel = $("panel");
    const textArea = $("text");
    const textHeight = textArea.getBoundingClientRect().height;
    const requiredHeight = Math.max(410, panel.scrollHeight - textHeight + 100);
    const safeHeight = Math.max(240, window.innerHeight - 16);
    const targetHeight = Math.min(requiredHeight, safeHeight);
    panel.style.maxHeight = safeHeight + "px";
    panel.style.minHeight = targetHeight + "px";
    if (panel.getBoundingClientRect().height < targetHeight - 1) {
      panel.style.height = targetHeight + "px";
    }
    const rect = host.getBoundingClientRect();
    const targetTop = Math.max(8, Math.min(rect.top, window.innerHeight - Math.min(panel.offsetHeight, safeHeight) - 8));
    host.style.top = targetTop + "px";
  };
  window.addEventListener("resize", fitPanelToContent);

  let sliderAnimation = null;
  const animateSliderTo = value => {
    const slider = $("speed");
    if (sliderAnimation !== null) cancelAnimationFrame(sliderAnimation);
    const from = Number(slider.value) || value;
    const to = Math.max(5, Math.min(120, value));
    const started = performance.now();
    const duration = 80;
    const animate = now => {
      const progress = Math.min(1, (now - started) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      slider.value = String(from + (to - from) * eased);
      if (progress < 1) sliderAnimation = requestAnimationFrame(animate);
      else {
        slider.value = String(to);
        sliderAnimation = null;
      }
    };
    sliderAnimation = requestAnimationFrame(animate);
  };

  const renderSpeed = () => {
    animateSliderTo(targetWpm);
    $("speedval").textContent = String(targetWpm);
  };
  const findEditor = () => {
    const frame = document.querySelector("iframe.docs-texteventtarget-iframe");
    try {
      return frame?.contentDocument?.querySelector('[contenteditable="true"][role="textbox"]') || null;
    } catch {
      return null;
    }
  };

  const focusDocumentEditor = () => {
    if (!activeEditor?.isConnected) throw new Error("Docs editor is no longer available.");
    // Release focus from any toolbar control so text can never land in the toolbar.
    const held = shadow.activeElement;
    if (held && typeof held.blur === "function") held.blur();
    const frame = document.querySelector("iframe.docs-texteventtarget-iframe");
    try { frame?.contentWindow?.focus(); } catch {}
    activeEditor.focus({ preventScroll: true });
    if (shadow.activeElement) throw new Error("Lost focus on the document.");
  };

  const syncControls = () => {
    const settingsLocked = running && !paused;
    $("text").disabled = running;
    $("speechButton").disabled = running;
    $("speed").disabled = settingsLocked;
    $("pauses").disabled = settingsLocked;
    $("start").disabled = running || !settingsReady;
    $("pause").disabled = !running || paused;
    $("resume").disabled = !running || !paused;
    $("stop").disabled = !running;
  };

  const paceDelay = char => {
    let delay = 12000 / targetWpm;
    if ($("pauses").checked && /[,;:]/.test(char)) delay += 180;
    if ($("pauses").checked && /[.!?]/.test(char)) delay += 350;
    return Math.max(8, delay);
  };

  const send = message => new Promise((resolve, reject) => {
    chrome.runtime.sendMessage(message, response => {
      if (chrome.runtime.lastError) return reject(new Error(chrome.runtime.lastError.message));
      if (!response?.ok) return reject(new Error(response?.error || "The extension could not send text."));
      resolve(response);
    });
  });

  const finish = async (message, resetPosition = false) => {
    running = false;
    paused = false;
    clearTimeout(timer);
    timer = null;
    if (resetPosition) { sourceIndex = 0; renderSpeed(); }
    state(message);
    syncControls();
    if (attached) {
      try { await send({ type: "TYPEFLOW_DETACH" }); } catch {}
      attached = false;
    }
    activeEditor = null;
  };

  const step = async () => {
    if (!running || paused || sending) return;
    const source = $("text").value;
    if (sourceIndex >= source.length) {
      await finish("Done", true);
      return;
    }
    const char = source[sourceIndex];
    try {
      sending = true;
      focusDocumentEditor();
      await send({ type: "TYPEFLOW_INSERT", text: char });
      sending = false;
      if (!running) return;
      sourceIndex += 1;
      if (!paused) state(sourceIndex + " / " + source.length);
      if (!running || paused) return;
      if (sourceIndex >= source.length) {
        await finish("Done", true);
        return;
      }
      timer = setTimeout(step, paceDelay(char));
    } catch (error) {
      sending = false;
      if (!running) return;
      await finish("Stopped: " + error.message);
    }
  };

  // The chosen speed is always a whole number. The slider itself moves in 0.01 steps so the
  // drifting speed looks smooth, so keyboard steps are handled here instead of by the browser.
  const setTargetWpm = value => {
    targetWpm = Math.max(5, Math.min(120, Math.round(Number(value) || 50)));
    $("speed").value = String(targetWpm);
    renderSpeed();
    saveSettings();
  };
  $("speed").addEventListener("input", () => setTargetWpm($("speed").value));
  $("speed").addEventListener("keydown", event => {
    const steps = { ArrowLeft: -1, ArrowDown: -1, ArrowRight: 1, ArrowUp: 1, PageDown: -10, PageUp: 10 };
    let next;
    if (event.key in steps) next = targetWpm + steps[event.key];
    else if (event.key === "Home") next = 5;
    else if (event.key === "End") next = 120;
    else return;
    event.preventDefault();
    setTargetWpm(next);
  });
  $("pauses").addEventListener("change", saveSettings);

  $("start").addEventListener("click", async () => {
    const source = $("text").value;
    if (!source) return state("Add text first");
    if (running) return;
    activeEditor = findEditor();
    if (!activeEditor) return state("Docs editor not found. Reload the tab.");
    try {
      focusDocumentEditor();
      state("Connecting…");
      await send({ type: "TYPEFLOW_ATTACH" });
      attached = true;
      running = true;
      paused = false;
      if (sourceIndex >= source.length) sourceIndex = 0;
      renderSpeed();
      syncControls();
      state("Typing…");
      void step();
    } catch (error) {
      await finish("Could not connect: " + error.message);
    }
  });

  $("pause").addEventListener("click", () => {
    if (!running || paused) return;
    paused = true;
    clearTimeout(timer);
    timer = null;
    syncControls();
    state("Paused. Adjust speed, then Resume.");
  });

  $("resume").addEventListener("click", () => {
    if (!running || !paused) return;
    try {
      focusDocumentEditor();
      paused = false;
      syncControls();
      state("Resuming…");
      void step();
    } catch (error) {
      void finish("Could not resume: " + error.message);
    }
  });

  $("stop").addEventListener("click", () => {
    void finish("Reset", true);
  });

  const loadSettings = async () => {
    if (!chrome.storage?.local) {
      settingsReady = true;
      syncControls();
      return;
    }
    try {
      const stored = await chrome.storage.local.get("typeflowSettings");
      const settings = stored.typeflowSettings || {};
      if (Number.isFinite(Number(settings.speed))) $("speed").value = String(settings.speed);
      if (typeof settings.pauses === "boolean") $("pauses").checked = settings.pauses;
    } catch (error) {
      console.warn("TypeFlow could not restore saved settings.", error);
    }
    targetWpm = Math.max(5, Math.min(120, Math.round(Number($("speed").value) || 50)));
    $("speed").value = String(targetWpm);
    settingsReady = true;
    renderSpeed();
    syncControls();
    saveSettings();
    try { await chrome.storage.local.remove(["typeflowProfiles", "typeflowActiveProfile"]); } catch {}
  };
  renderSpeed();
  syncControls();
  document.documentElement.appendChild(host);
  void (async () => {
    await loadSettings();
    requestAnimationFrame(() => requestAnimationFrame(fitPanelToContent));
  })();
})();