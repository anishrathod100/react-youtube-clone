import React, { useEffect, useState } from "react";
import "./Related.css";
import { API_KEY, value_converter } from "../../data";

const Related = ({ categoryId }) => {
  const [apiData, setApiData] = useState([]);
  console.log(apiData);
  const fetchData = async () => {
    const api = `https://youtube.googleapis.com/youtube/v3/videos?part=snippet%2CcontentDetails%2Cstatistics&chart=mostPopular&regionCode=US&maxResults=50&videoCategoryId=${categoryId}&key=${API_KEY}`;

    await fetch(api)
      .then((res) => res.json())
      .then((data) => setApiData(data?.items));
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <>
      <div className="related">
        {apiData?.map((video) => (
          <div className="video_list" key={video.id}>
            <img src={video.snippet.thumbnails.medium.url} alt="" />
            <div className="vid_info">
              <h4>{video.snippet.description.slice(1, 50)}</h4>
              <p>
                <h4>{video.snippet.channelTitle}</h4>
              </p>
              <p>
                {value_converter(video.snippet.statsistics?.viewCount) || "5k "}
                views{" "}
              </p>
            </div>
          </div>
        ))}
      </div>
    </>
  );
};

export default Related;
