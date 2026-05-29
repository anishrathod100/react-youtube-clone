import React, { useEffect, useState } from "react";
import "./PlayVideo.css";
import video from "../../assets/video.mp4";
import like from "../../assets/like.png";
import dislike from "../../assets/dislike.png";
import share from "../../assets/share.png";
import save from "../../assets/save.png";
import jack from "../../assets/jack.png";
import user from "../../assets/user_profile.jpg";
import { useData } from "../../context/DataContext";
import { API_KEY, value_converter } from "../../data";
import moment from "moment";

const PlayVideo = ({ videoId }) => {
  const [apiData, setApiData] = useState(null);
  const [channelData, setChannelData] = useState(null);
  const [commentsData, setCommentsData] = useState(null);

  const fetchData = async () => {
    const api = `https://youtube.googleapis.com/youtube/v3/videos?part=snippet%2CcontentDetails%2Cstatistics&id=${videoId}&key=${API_KEY}`;

    await fetch(api)
      .then((res) => res.json())
      .then((data) => setApiData(data?.items?.[0]));
  };

  // fetching channel data
  const fetchChannelData = async () => {
    const api = `https://youtube.googleapis.com/youtube/v3/channels?part=snippet%2CcontentDetails%2Cstatistics&id=${apiData?.snippet?.channelId}&key=${API_KEY}`;

    await fetch(api)
      .then((res) => res.json())
      .then((data) => setChannelData(data?.items[0]));

    // fetching comments data by videoId
    const comment_api = `https://youtube.googleapis.com/youtube/v3/commentThreads?part=snippet%2Creplies&maxResults=50&videoId=${videoId}&key=${API_KEY}`;

    await fetch(comment_api)
      .then((res) => res.json())
      .then((data) => setCommentsData(data?.items));
  };

  useEffect(() => {
    fetchData();
  }, []);

  useEffect(() => {
    fetchChannelData();
  }, [apiData]);

  return (
    <>
      <div className="play_video">
        {/* <video src={video} controls autoPlay muted></video> */}
        <iframe
          src={`https://www.youtube.com/embed/${videoId}?autoplay=1`}
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        ></iframe>
        <h3>{apiData?.snippet?.title || "Title Here..."}</h3>
        <div className="play_info">
          <p>
            {apiData ? value_converter(apiData?.statistics?.viewCount) : "16k"}{" "}
            views &bull; {moment(apiData?.snippet?.publishedAt).fromNow()}
          </p>
          <div className="play_actions">
            <span>
              <img src={like} alt="like" />
              {apiData
                ? value_converter(apiData?.statistics?.likeCount)
                : "16k"}{" "}
            </span>
            <span>
              <img src={dislike} alt="dislike" />5
            </span>
            <span>
              <img src={share} alt="share" />
              20
            </span>
            <span>
              <img src={save} alt="save" />
              50
            </span>
          </div>
        </div>
        <hr />
        <div className="channel_info">
          <img src={jack} alt="channel" />
          <div className="channel_details">
            <h4>{apiData?.snippet?.channelTitle || "Channel Name"}</h4>
            <p>
              {value_converter(channelData?.statistics?.subscriberCount) || "0"}{" "}
              Subscriber
            </p>
          </div>
          <button className="subscribe_btn">Subscribe</button>
        </div>
        <div className="description">
          <p>
            {apiData?.snippet?.description.slice(0, 250) ||
              "Description is not available for this video."}
          </p>
          <hr />
          <h4>
            {apiData
              ? value_converter(apiData?.statistics?.commentCount)
              : "20"}{" "}
            Comments
          </h4>

          {commentsData?.map((comment) => (
            <div className="comment" key={comment.id}>
              <img
                src={
                  comment?.snippet?.topLevelComment?.snippet
                    ?.authorProfileImageUrl || user
                }
                alt="user"
              />
              <div className="">
                <h3>
                  {comment?.snippet?.topLevelComment?.snippet.authorDisplayName}{" "}
                  <span>
                    {moment(
                      comment?.snippet?.topLevelComment?.snippet.publishedAt,
                    ).fromNow()}
                  </span>{" "}
                </h3>
                <p>{comment?.snippet?.topLevelComment?.snippet.textDisplay}</p>
                <div className="comment_action">
                  <img src={like} alt="" />
                  <span>
                    {comment?.snippet?.topLevelComment?.snippet.likeCount}
                  </span>
                  <img src={dislike} alt="" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default PlayVideo;
