import React from "react";
import "./Video.css";
import PlayVideo from "../../components/PlayVideo/PlayVideo";
import Related from "../../components/Related/Related";
import { useParams } from "react-router-dom";
const Video = () => {
  const { videoId, categoryId } = useParams();
  return (
    <>
      <div className="play_container">
        <PlayVideo videoId={videoId} />
        <Related categoryId={categoryId} />
      </div>
    </>
  );
};

export default Video;
