import React, { useEffect, useRef, useState } from "react";
import Markdown from "react-markdown";
import RouteMap from "./RouteMap";
import YoutubeEmbed from "./YoutubeEmbed";

function ChatMessage({ promptlog, num }) {
  const chatmessageref = useRef();
  const [displayedResponses, setDisplayedResponses] = useState({});
  const allowedLangs = ["en-US", "en-GB", "en-CA", "en-AU", "en-NZ", "en-IN"];

  /* ---------------- Auto scroll ---------------- */
  useEffect(() => {
    if (chatmessageref.current) {
      chatmessageref.current.scrollTop =
        chatmessageref.current.scrollHeight;
    }
  }, [displayedResponses, promptlog]);

  /* ---------------- Voice synthesis ---------------- */
  useEffect(() => {
    if (promptlog.length > 0) {
      window.speechSynthesis.cancel();

      const voices = window.speechSynthesis
        .getVoices()
        .filter(v => allowedLangs.includes(v.lang))
        .slice(0, 8);

      const lastMessage = promptlog[promptlog.length - 1];
      const text =
        typeof lastMessage?.response === "string"
          ? lastMessage.response
          : lastMessage?.response?.text;

      if (text) {
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.voice = voices[num] || voices[1];
        window.speechSynthesis.speak(utterance);
      }
    }

    return () => window.speechSynthesis.cancel();
  }, [promptlog, num]);

  /* ---------------- Typing animation ---------------- */
  useEffect(() => {
  if (promptlog.length === 0) return;

  const lastIndex = promptlog.length - 1;
  const response = promptlog[lastIndex]?.response;

  const isMap =
    typeof response === "object" && response?.isMap === true;
  const isYoutube =
    typeof response === "object" && response?.isYoutube === true;

  // ❌ Skip typing animation for Map / YouTube
  if (isMap || isYoutube) {
    setDisplayedResponses(prev => ({
      ...prev,
      [lastIndex]: null
    }));
    return;
  }

  const text =
    typeof response === "string" ? response : response?.text;

  if (!text) return;

  setDisplayedResponses(prev => ({ ...prev, [lastIndex]: "" }));

  let i = 0;
  const interval = setInterval(() => {
    setDisplayedResponses(prev => ({
      ...prev,
      [lastIndex]: text.slice(0, i + 1)
    }));
    i++;
    if (i >= text.length) clearInterval(interval);
  }, 40);

  return () => clearInterval(interval);
}, [promptlog]);


  return (
    <div
      ref={chatmessageref}
      style={{
        maxHeight: "59vh",
        overflowY: "auto",
        marginTop: "1rem",
        zIndex: 0,
        width: "100%",
        height: "100%",
        scrollBehavior: "smooth"
      }}
      className="px-2 d-flex flex-column align-items-md-center totalprompt"
    >
      {promptlog.map((value, index) => {
        const response = value?.response;
        const isMap =
          typeof response === "object" && response?.isMap === true;
        const isYoutube =
          typeof response === "object" && response?.isYoutube === true;

        return (
          <div className="prompt" key={index}>
            {/* USER */}
            {value.prompt && (
              <div className="d-flex justify-content-end my-2 w-100">
                <div
                  className="rounded-4 p-3 ragchatbox-white-color ragchatbox-lightblack-bg fw-semibold"
                  style={{ maxWidth: "75%" }}
                >
                  <p className="mb-0">{value.prompt}</p>
                </div>
              </div>
            )}

            {/* ASSISTANT */}
            {response && (
              <div className="d-flex w-100 my-2">
                <div
                  className="rounded-4 p-3 chat-response"
                  style={{ maxWidth: "75%" }}
                >
                  {/* TEXT (original behavior) */}
                  {(typeof response === "string" || response?.text) && (
                    <Markdown>
                      {displayedResponses[index] ??
                        (typeof response === "string"
                          ? response
                          : response.text)}
                    </Markdown>
                  )}

                  {/* MAP */}
                  {isMap && response.polyline && (
                    <>
                      <p className="fw-semibold mb-1 mt-2">
                        🚗 {response.summary}
                      </p>
                      <p className="mb-2">
                        Distance: <b>{response.distance}</b> · Duration:{" "}
                        <b>{response.duration}</b>
                      </p>
                      <RouteMap polyline={response.polyline} />
                    </>
                  )}

                  {/* YOUTUBE */}
                  {isYoutube && response.video?.videoId && (
                    <YoutubeEmbed
                      videoId={response.video.videoId}
                      title={response.video.title}
                      channel={response.video.channel}
                    />
                  )}
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

export default ChatMessage;
