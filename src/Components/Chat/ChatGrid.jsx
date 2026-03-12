import React, { useEffect, useState } from "react";
import ChatInput from "./ChatInput";
import ChatMessage from "./ChatMessage";
import { useSpeechRecognition, useSpeechSynthesis } from "react-speech-kit";

function ChatGrid({ baseUrl, roles }) {
  const [prompt, setPrompt] = useState("");
  const [promptlog, setPromptLog] = useState([]);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isOn, setIsOn] = useState(true);
  //const { reactvoices } = useSpeechSynthesis();
  const [voices, setVoices] = useState([]);
  const [selectedVoice, setSelectedVoice] = useState(-1);
  const allowedLangs = ["en-US", "en-GB", "en-CA", "en-AU", "en-NZ", "en-IN"];
  useEffect(() => {
    const loadVoices = () => {
      const availableVoices = window.speechSynthesis.getVoices().filter(voice => allowedLangs.includes(voice.lang)).slice(0, 8);
      setVoices(availableVoices);
    };

    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices;
  }, []);

  function handleClick(index) {
    localStorage.setItem("voice", index);
    setSelectedVoice(index);
  }

  useEffect(() => {
    const interval = setInterval(() => {
      setIsSpeaking(window.speechSynthesis.speaking);
    }, 30); 

    return () => clearInterval(interval);
  }, []);



  return (
    <div className="px-2 py-3 mx-1" style={{ backgroundColor: "whitesmoke" }}>
      <div className="d-flex flex-column flex-lg-row">
        
        <div className="d-block d-lg-none px-2">
          <div className="card rounded-2 border shadow-none w-100 mb-2 text-nowrap p-2">
            <div className="px-3">
              <span className="fs-5 fw-bold" style={{ color: "rgb(28, 61, 92)" }}>Voices</span>
            </div>
            <div className="overflow-x-scroll">
              <div className="px-3 py-2 row" style={{ width: `${voices.length * 197}px`, minWidth: "100%" }}>
                {voices.map((_, index) => (
                  <div
                    key={index}
                    className={`card border-0 avatarimage d-flex justify-content-center ${selectedVoice === index ? "bg-success" : ""}`}
                    onClick={() => handleClick(index)}
                    style={{ cursor: "pointer" }}
                  >
                    <img className="d-flex align-content-center" src={`/Chat/Image${index + 1}.png`} style={{ borderRadius: "100px" }} alt={`Voice ${index}`} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="col-lg-9 d-flex flex-column align-items-center justify-content-center mb-2 px-2">
          <div className="card rounded-2 border shadow-none w-100 p-2" style={{ height: "86vh" }}>
            <div className="d-flex flex-column">

              <div className="px-1 d-flex flex-row justify-content-between">
                <span className="fs-5 fw-bold" style={{ color: "rgb(28, 61, 92)" }}>Companion</span>
                {isSpeaking && (
                  <button
                    onClick={() => {
                      window.speechSynthesis.cancel();
                      setIsOn(false);
                    }}
                    className="rounded-lg text-white fw-bold" style={{backgroundColor : "rgb(28, 61, 92)", color:"white" }} >
                    Cancel Voice
                  </button>
                )}
              </div>

              <div className="container-fluid d-flex flex-column align-items-center justify-content-center p-0" style={{ minHeight: "83vh" }}>
                {promptlog.length !== 0 && (
                  <ChatMessage className="w-100" prompt={prompt} setPrompt={setPrompt} promptlog={promptlog} setPromptLog={setPromptLog} num={selectedVoice} />
                )}
                <ChatInput className="w-100" prompt={prompt} setPrompt={setPrompt} promptlog={promptlog} setPromptlog={setPromptLog} roles={roles} baseURI={baseUrl} />
              </div>
            </div>
          </div>
        </div>

        <div className="col-lg-3 d-none d-lg-block d-lg-flex justify-content-lg-center mb-2 px-2">
          <div className="card rounded-2 border shadow-none w-100 p-2 overflow-y-scroll overflow-x-hidden" style={{ height: "86vh" }}>
            <div className="d-flex flex-column">
              <div className="px-3">
                <span className="fs-5 fw-bold" style={{ color: "rgb(28, 61, 92)" }}>Voices</span>
              </div>
              <div className="px-3 py-2 row justify-content-center">
                {voices.map((_, index) => (
                  <div
                    key={index}
                    className={`card border-0 avatarimage d-flex justify-content-center ${selectedVoice === index ? "bg-success" : ""}`}
                    onClick={() => handleClick(index)}
                    style={{ cursor: "pointer" }}
                  >
                    <img className="d-flex align-content-center" src={`/Chat/Image${index + 1}.png`} style={{ borderRadius: "100px" }} alt={`Voice ${index}`} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

export default ChatGrid;
