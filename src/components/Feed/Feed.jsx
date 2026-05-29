import React from "react";
import "./Feed.css";
import { Link } from "react-router-dom";
import { useData } from "../../context/DataContext";
import { value_converter } from "../../data";
import moment from "moment";
import Loading from "../Loading/Loading";
const Feed = () => {
  const { data, loading, search } = useData();
  console.log(data);
  return (
    <>
      <div className="feed">
        {loading ? (
          <Loading />
        ) : (
          data
            .filter((item) =>
              item.snippet.channelTitle.toLowerCase().includes(search),
            )
            .map((item, index) => (
              <Link
                key={index}
                to={`/video/${item.snippet.categoryId}/${item.id}`}
                className="card"
              >
                <img src={item.snippet.thumbnails.medium.url} alt="" />
                <h2>{item.snippet.title}</h2>
                <h3>{item.snippet.channelTitle}</h3>
                <p>
                  {value_converter(item.statistics.viewCount)} views &bull;{" "}
                  {moment(item.snippet.publishedAt).fromNow()}
                </p>
              </Link>
            ))
        )}
      </div>
    </>
  );
};

export default Feed;
