import React from "react";

function YoutubeEmbed({ videoId, title, channel }) {
  return (
    <div className="mt-3">
      <iframe
        width="100%"
        height="315"
        src={`https://www.youtube.com/embed/${videoId}`}
        title={title}
        frameBorder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
        style={{ borderRadius: "12px" }}
      />
      <p className="fw-semibold mt-1">{title}</p>
      <small className="text-muted">{channel}</small>
    </div>
  );
}

export default YoutubeEmbed;
