import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const CreatePost = () => {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const navigate = useNavigate();

  const submitHandler = async (e) => {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData(e.target);

    try {
      await axios.post("http://localhost:3000/create-post", formData);
      
      setSuccess(true);
      setLoading(false);

      setTimeout(() => {
        navigate("/");
      }, 1000);

    } catch (err) {
      setLoading(false);
      alert("Error creating post");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center 
                    bg-linear-to-br from-purple-100 via-pink-100 to-indigo-100 
                    px-6">

      <section className="w-full max-w-xl 
                          bg-white 
                          rounded-2xl shadow-2xl 
                          p-10 relative">

        <h1 className="text-2xl font-bold text-gray-800 
                       text-center mb-8">
          Create Post
        </h1>

        {success && (
          <div className="absolute inset-0 bg-white/90 backdrop-blur-sm 
                          flex items-center justify-center rounded-2xl">
            <div className="text-center">
              <div className="text-5xl mb-4">✅</div>
              <p className="text-lg font-semibold text-gray-700">
                Post Created Successfully!
              </p>
            </div>
          </div>
        )}

        <form className="flex flex-col gap-6" onSubmit={submitHandler}>
          <input
            type="file"
            name="image"
            accept="image/*"
            required
            className="w-full text-sm text-gray-600
                       file:mr-4 file:py-2 file:px-4 
                       file:rounded-lg file:border-0 
                       file:bg-linear-to-r 
                       file:from-purple-500 file:to-indigo-500 
                       file:text-white"
          />

          <input
            type="text"
            placeholder="Enter Caption"
            name="caption"
            required
            className="w-full bg-gray-50 border border-gray-300 
                       text-gray-800 placeholder-gray-400 
                       rounded-lg px-4 py-3 
                       focus:outline-none focus:ring-2 
                       focus:ring-purple-400"
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-linear-to-r 
                       from-purple-500 to-indigo-500 
                       text-white py-3 rounded-lg 
                       font-semibold  
                       hover:shadow-lg 
                       transition-all duration-300 
                       disabled:opacity-70"
          >
            {loading ? "Posting..." : "Submit"}
          </button>
        </form>

      </section>
    </div>
  );
};

export default CreatePost;