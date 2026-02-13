import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const Posts = () => {
  const [post, setPost] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    axios.get("http://localhost:3000/get-post").then((res) => {
      setPost(res.data.posts);
    });
  }, []);

  return (
    <div className="min-h-screen bg-linear-to-br from-purple-100 via-pink-100 to-indigo-100 flex justify-center">
      <div className="w-full max-w-lg relative">
        {/* Posts */}
        <div className="px-4 py-6 space-y-8 pb-28">
          {post.length > 0 ? (
            post.map((item) => (
              <div
                key={item._id}
                className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg hover:shadow-2xl transition duration-300 overflow-hidden"
              >
                {/* Image */}
                <div className="aspect-square bg-gray-200">
                  <img
                    src={item.image}
                    alt={item.caption}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Caption */}
                <div className="px-5 py-4">
                  <p className="text-gray-700 text-sm leading-relaxed">
                    {item.caption}
                  </p>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center text-gray-500 mt-20">No posts yet</div>
          )}
        </div>

        {/* Floating Create Button */}
        <button
          onClick={() => navigate("/create")}
          className="fixed bottom-8 right-8 bg-linear-to-r from-purple-500 via-pink-500 to-indigo-500 text-white w-14 h-14 rounded-full shadow-xl text-2xl flex items-center justify-center hover:scale-110 transition"
        >
          +
        </button>
      </div>
    </div>
  );
};

export default Posts;
