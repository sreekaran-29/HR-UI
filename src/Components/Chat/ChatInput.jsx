import React, { useEffect, useState } from "react";
import ApiCallButton from "./ApiCallButton";
import MicInputButton from "./MicInputButton";
import { generate } from "../../Services/ApiCalls";

function ChatInput({ prompt, setPrompt, promptlog, setPromptlog, baseURI }) {
  const [loading, setLoading] = useState(false);
  const trimmedinput = prompt.trim();

  const handleChange = (e) => {
    setPrompt(e.target.value);
  };

  const handleclick = async (value) => {
    if (!value.trim()) return;

    setLoading(true);

    // ✅ Add prompt ONCE
    setPromptlog((prev) => [
      ...prev,
      { prompt: value, response: null }
    ]);

    setPrompt("");

    try {
      const payload = { prompt: value };
      const apiResponse = await generate(payload, baseURI);

      // ✅ Attach response to SAME prompt
      setPromptlog((prev) => {
        const updated = [...prev];
        updated[updated.length - 1].response = apiResponse.data;
        return updated;
      });
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={`mb-4 ${promptlog.length ? "chatgrid-bottom" : "chatgrid"}`}>
      {promptlog.length === 0 && <h3>How May I help you?</h3>}

      <div className="border p-2 chatbox" style={{ borderRadius: "20px" }}>
        <textarea
          style={{ resize: "none", width: "95%" }}
          placeholder="ask me anything"
          onChange={handleChange}
          value={prompt}
          onKeyDown={(e) => {
            if (e.key === "Enter" && trimmedinput) {
              e.preventDefault();
              handleclick(prompt);
            }
          }}
        />

        <div className="d-flex justify-content-end mt-2">
          {!loading && trimmedinput && (
            <ApiCallButton handleClick={handleclick} prompt={prompt} />
          )}

          {!loading && !trimmedinput && (
            <MicInputButton
              setPrompt={setPrompt}
              handleclick={handleclick}
            />
          )}

          {loading && <div className="loader" />}
        </div>
      </div>
    </div>
  );
}

export default ChatInput;
