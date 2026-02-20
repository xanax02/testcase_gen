import React, { useEffect, useRef, useState } from "react";
import ReactPlayer from "react-player/lazy";

import "./VideoPlayer.scss";
import { useSelector } from "react-redux";
import { selectSelectedConvInputType } from "../../../store/selectors/chatSelectors";
import constants from "../../../constants";

function VideoPlayer(props) {
  const [activeIndex, setActiveIndex] = useState(null);
  const { video_data } = props;
  const playerRef = useRef(null);
  const [error, setError] = useState(null);
  const [playerKey, setPlayerKey] = useState(0);
  const [isReady, setIsReady] = useState(false);

  const selectedConversationInputType = useSelector(
    selectSelectedConvInputType,
  );

  const handleOnError = (e) => {
    if (e && e.message) {
      setError(e);
    } else {
      setError({ message: "An unknown error occurred" });
    }
  };

  const video_source_list = video_data?.file_source_URIs;
  const video_source_files = video_data?.sources;
  const video_source_url =
    activeIndex != null ? video_source_list[activeIndex] : video_source_list[0];
  const time_starts = video_data?.timestamps;

  const setSeekTo = (index) => {
    setIsReady(false);
    setActiveIndex(index);
    setPlayerKey((prevValue) => prevValue + 1);
  };

  const handleOnReady = () => {
    setIsReady(true);
  };

  useEffect(() => {
    if (isReady) {
      if (playerRef.current && activeIndex != null) {
        playerRef.current.seekTo(time_starts[activeIndex], "seconds", true);
      }
    }
  }, [isReady]);

  return (
    <div className="outer-container">
      <div className="video-player-contanier">
        {error ? (
          <div>Error loading video: {error.message}</div>
        ) : (
          <ReactPlayer
            key={playerKey}
            className="react-player"
            ref={playerRef}
            url={video_source_url}
            controls
            height={"100%"}
            width={"100%"}
            onError={handleOnError}
            onReady={handleOnReady}
            style={{ backgroundSize: "contain" }}
          />
        )}
      </div>
      <p>
        Video source:{" "}
        {selectedConversationInputType?.title ==
        constants.CHATBOT_CONVO_TYPES.YOUTUBE ? (
          <a href={video_source_url} target="_blank" rel="noopener noreferrer">
            {video_source_url}
          </a>
        ) : activeIndex == null ? (
          video_source_files[0]
        ) : (
          video_source_files[activeIndex]
        )}
      </p>
      <p>Relevant timestamps for the provided answer:</p>
      <div className="selector-container">
        {time_starts.map((time, index) => (
          <div
            className={`selector-container__button ${
              activeIndex === index ? "selector-container__button--active" : ""
            }`}
            key={index}
            onClick={() => setSeekTo(index)}
          >
            Timestamp {index + 1}
          </div>
        ))}
      </div>
    </div>
  );
}

export default VideoPlayer;
