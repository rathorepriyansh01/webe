import React, { useState } from "react";
import { Star, ShieldCheck, Camera, Check } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export const ReviewSection = ({ initialReviews = [], rating = 4.8, reviewsCount = 0 }) => {
  const [reviews, setReviews] = useState(initialReviews);
  const [showAddForm, setShowAddForm] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    rating: 5,
    title: "",
    comment: "",
    image: ""
  });
  const [submitted, setSubmitted] = useState(false);

  // Generate counts for star distributions
  const totalRatings = reviews.length + 12; // Add mock ratings to seed the bars
  const starDistribution = {
    5: Math.round(((reviews.filter(r => r.rating === 5).length + 8) / totalRatings) * 100),
    4: Math.round(((reviews.filter(r => r.rating >= 4 && r.rating < 5).length + 3) / totalRatings) * 100),
    3: Math.round(((reviews.filter(r => r.rating >= 3 && r.rating < 4).length + 1) / totalRatings) * 100),
    2: 0,
    1: 0
  };

  const handleRatingSelect = (selectedRating) => {
    setFormData(prev => ({ ...prev, rating: selectedRating }));
  };

  const handleSubmitReview = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.comment || !formData.title) {
      alert("Please fill in all fields");
      return;
    }

    const newReview = {
      id: `rev-user-${Date.now()}`,
      user: formData.name,
      rating: formData.rating,
      date: new Date().toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric"
      }),
      verified: true,
      title: formData.title,
      comment: formData.comment,
      images: formData.image ? [formData.image] : []
    };

    setReviews(prev => [newReview, ...prev]);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setShowAddForm(false);
      setFormData({ name: "", rating: 5, title: "", comment: "", image: "" });
    }, 2000);
  };

  const renderStars = (num, interactive = false) => {
    return (
      <div className="flex gap-1">
        {Array.from({ length: 5 }).map((_, i) => {
          const filled = i < num;
          return (
            <Star
              key={i}
              onClick={() => interactive && handleRatingSelect(i + 1)}
              className={`w-4 h-4 ${filled ? "fill-luxury-gold text-luxury-gold" : "text-white/20"} ${interactive ? "cursor-pointer hover:scale-110 transition-transform" : ""}`}
            />
          );
        })}
      </div>
    );
  };

  return (
    <div className="mt-16 border-t border-white/10 pt-16">
      <h2 className="text-2xl font-display uppercase tracking-wider mb-8">Customer Reviews</h2>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-12">
        {/* Left Side: Summary and breakdown */}
        <div className="lg:col-span-4 flex flex-col space-y-6">
          <div className="flex items-baseline gap-4">
            <span className="text-5xl font-display font-light text-white">{rating}</span>
            <div className="flex flex-col">
              {renderStars(Math.round(rating))}
              <span className="text-xs text-white/50 mt-1">Based on {reviewsCount || reviews.length} verified buyers</span>
            </div>
          </div>

          {/* Star Progress Bars */}
          <div className="space-y-3 pt-2">
            {[5, 4, 3, 2, 1].map((stars) => {
              const pct = starDistribution[stars] || 0;
              return (
                <div key={stars} className="flex items-center gap-3 text-xs font-sans">
                  <span className="w-3 text-white/60">{stars}★</span>
                  <div className="flex-grow h-2 bg-white/5 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-luxury-gold"
                      style={{ width: `${pct}%` }}
                    ></div>
                  </div>
                  <span className="w-8 text-right text-white/40">{pct}%</span>
                </div>
              );
            })}
          </div>

          <button
            onClick={() => setShowAddForm(!showAddForm)}
            className="w-full py-3 border border-white/20 text-white font-sans text-xs tracking-widest uppercase hover:border-luxury-gold hover:text-luxury-gold transition-colors duration-300 rounded-sm"
          >
            {showAddForm ? "Cancel Review" : "Write A Review"}
          </button>
        </div>

        {/* Right Side: Reviews list & submission form */}
        <div className="lg:col-span-8">
          <AnimatePresence mode="wait">
            {showAddForm ? (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="glass-card p-6 rounded-sm border border-white/10"
              >
                {submitted ? (
                  <div className="flex flex-col items-center justify-center py-12 text-center">
                    <div className="w-12 h-12 bg-luxury-gold/10 border border-luxury-gold/30 rounded-full flex items-center justify-center mb-4">
                      <Check className="w-6 h-6 text-luxury-gold" />
                    </div>
                    <h3 className="text-lg font-display text-white uppercase tracking-wider">Review Submitted</h3>
                    <p className="text-sm text-white/50 mt-2">Thank you! Your feedback helps the Aurum community.</p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmitReview} className="space-y-4">
                    <h3 className="text-sm font-display uppercase tracking-widest text-luxury-gold">Share Your Experience</h3>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="flex flex-col">
                        <label className="text-[10px] uppercase text-white/50 tracking-wider mb-1">Your Name</label>
                        <input
                          type="text"
                          required
                          value={formData.name}
                          onChange={e => setFormData(prev => ({ ...prev, name: e.target.value }))}
                          className="bg-white/5 border border-white/10 p-2.5 text-sm text-white focus:outline-none focus:border-luxury-gold"
                        />
                      </div>
                      <div className="flex flex-col">
                        <label className="text-[10px] uppercase text-white/50 tracking-wider mb-1">Rating</label>
                        <div className="h-10 flex items-center">
                          {renderStars(formData.rating, true)}
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col">
                      <label className="text-[10px] uppercase text-white/50 tracking-wider mb-1">Review Title</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Elegant and warm"
                        value={formData.title}
                        onChange={e => setFormData(prev => ({ ...prev, title: e.target.value }))}
                        className="bg-white/5 border border-white/10 p-2.5 text-sm text-white focus:outline-none focus:border-luxury-gold"
                      />
                    </div>

                    <div className="flex flex-col">
                      <label className="text-[10px] uppercase text-white/50 tracking-wider mb-1">Comments</label>
                      <textarea
                        required
                        rows="4"
                        placeholder="Detail your thoughts on sizing, quality, craftsmanship, and materials..."
                        value={formData.comment}
                        onChange={e => setFormData(prev => ({ ...prev, comment: e.target.value }))}
                        className="bg-white/5 border border-white/10 p-2.5 text-sm text-white focus:outline-none focus:border-luxury-gold resize-none"
                      ></textarea>
                    </div>

                    <div className="flex flex-col">
                      <label className="text-[10px] uppercase text-white/50 tracking-wider mb-1">Upload Photo URL (Optional)</label>
                      <div className="flex items-center gap-2">
                        <input
                          type="text"
                          placeholder="Paste an Unsplash image link or standard image URL"
                          value={formData.image}
                          onChange={e => setFormData(prev => ({ ...prev, image: e.target.value }))}
                          className="flex-grow bg-white/5 border border-white/10 p-2.5 text-sm text-white focus:outline-none focus:border-luxury-gold"
                        />
                        <div className="w-10 h-10 border border-white/10 bg-white/5 flex items-center justify-center text-white/40">
                          <Camera className="w-4 h-4" />
                        </div>
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="w-full py-3 bg-white text-black text-xs font-sans tracking-widest uppercase hover:bg-luxury-gold transition-colors duration-300 font-medium rounded-sm"
                    >
                      Submit Review
                    </button>
                  </form>
                )}
              </motion.div>
            ) : (
              <div className="space-y-8">
                {reviews.length === 0 ? (
                  <p className="text-sm text-white/40 italic">No reviews yet for this product. Be the first to leave a review!</p>
                ) : (
                  reviews.map((rev) => (
                    <motion.div
                      key={rev.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="border-b border-white/5 pb-8 flex flex-col space-y-3"
                    >
                      <div className="flex justify-between items-start">
                        <div className="flex flex-col space-y-1">
                          <span className="font-sans font-semibold text-white text-sm">{rev.user}</span>
                          <div className="flex items-center gap-2">
                            {renderStars(rev.rating)}
                            {rev.verified && (
                              <span className="flex items-center gap-1 text-[10px] text-green-500 font-medium tracking-wider uppercase">
                                <ShieldCheck className="w-3 h-3" />
                                Verified Buyer
                              </span>
                            )}
                          </div>
                        </div>
                        <span className="text-[11px] text-white/40 font-sans">{rev.date}</span>
                      </div>

                      <h4 className="text-sm font-sans font-medium text-white tracking-wide">{rev.title}</h4>
                      <p className="text-xs text-white/70 leading-relaxed font-sans font-light">{rev.comment}</p>

                      {rev.images && rev.images.length > 0 && (
                        <div className="flex gap-2 pt-2">
                          {rev.images.map((img, i) => (
                            <img
                              key={i}
                              src={img}
                              alt="Review attachment"
                              className="w-20 h-20 object-cover border border-white/10 hover:opacity-80 transition-opacity cursor-pointer rounded-sm"
                            />
                          ))}
                        </div>
                      )}
                    </motion.div>
                  ))
                )}
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};
