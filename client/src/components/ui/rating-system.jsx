import React, { useState } from "react";
import { motion } from "framer-motion";
import { Star, ThumbsUp, Flag, MoreVertical } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export const StarRating = ({ 
  rating = 0, 
  maxRating = 5, 
  size = "md",
  readonly = false,
  onChange,
  showValue = true
}) => {
  const [hover, setHover] = useState(0);
  const [currentRating, setCurrentRating] = useState(rating);

  const sizes = {
    sm: "w-4 h-4",
    md: "w-6 h-6",
    lg: "w-8 h-8",
    xl: "w-10 h-10"
  };

  const handleClick = (value) => {
    if (readonly) return;
    setCurrentRating(value);
    onChange?.(value);
  };

  return (
    <div className="flex items-center gap-2">
      <div className="flex gap-1">
        {[...Array(maxRating)].map((_, index) => {
          const value = index + 1;
          const isFilled = value <= (hover || currentRating);

          return (
            <motion.button
              key={index}
              whileHover={!readonly ? { scale: 1.2 } : {}}
              whileTap={!readonly ? { scale: 0.9 } : {}}
              onClick={() => handleClick(value)}
              onMouseEnter={() => !readonly && setHover(value)}
              onMouseLeave={() => !readonly && setHover(0)}
              disabled={readonly}
              className={`${readonly ? "cursor-default" : "cursor-pointer"} transition-colors`}
            >
              <Star
                className={`${sizes[size]} ${
                  isFilled
                    ? "fill-yellow-400 text-yellow-400"
                    : "text-gray-300 dark:text-gray-600"
                }`}
              />
            </motion.button>
          );
        })}
      </div>
      {showValue && (
        <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">
          {currentRating.toFixed(1)}
        </span>
      )}
    </div>
  );
};

export const RatingDistribution = ({ ratings = {} }) => {
  const total = Object.values(ratings).reduce((sum, count) => sum + count, 0);
  const average = total > 0
    ? Object.entries(ratings).reduce((sum, [stars, count]) => sum + stars * count, 0) / total
    : 0;

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-4">
        <div className="text-center">
          <div className="text-5xl font-bold text-gray-900 dark:text-white">
            {average.toFixed(1)}
          </div>
          <StarRating rating={average} readonly size="sm" showValue={false} />
          <div className="text-sm text-gray-500 mt-1">{total} reviews</div>
        </div>

        <div className="flex-1 space-y-2">
          {[5, 4, 3, 2, 1].map(stars => {
            const count = ratings[stars] || 0;
            const percentage = total > 0 ? (count / total) * 100 : 0;

            return (
              <div key={stars} className="flex items-center gap-2">
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300 w-8">
                  {stars}★
                </span>
                <div className="flex-1 h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${percentage}%` }}
                    transition={{ duration: 0.5, delay: (5 - stars) * 0.1 }}
                    className="h-full bg-yellow-400"
                  />
                </div>
                <span className="text-sm text-gray-500 w-12 text-right">
                  {count}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export const ReviewCard = ({ 
  review,
  onLike,
  onReport,
  onEdit,
  onDelete,
  currentUserId
}) => {
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(review.likes || 0);

  const handleLike = () => {
    setLiked(!liked);
    setLikeCount(prev => liked ? prev - 1 : prev + 1);
    onLike?.(review.id);
  };

  const getTimeAgo = (timestamp) => {
    const now = new Date();
    const reviewTime = new Date(timestamp);
    const diffDays = Math.floor((now - reviewTime) / 86400000);

    if (diffDays === 0) return "Today";
    if (diffDays === 1) return "Yesterday";
    if (diffDays < 7) return `${diffDays} days ago`;
    if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`;
    return reviewTime.toLocaleDateString();
  };

  const isOwner = currentUserId === review.userId;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md border border-gray-100 dark:border-gray-700"
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-start gap-3">
          <Avatar className="w-10 h-10">
            <img src={review.userAvatar || "/default-avatar.png"} alt={review.userName} />
          </Avatar>
          <div>
            <h4 className="font-semibold text-gray-900 dark:text-white">
              {review.userName}
            </h4>
            <div className="flex items-center gap-2 mt-1">
              <StarRating rating={review.rating} readonly size="sm" showValue={false} />
              <span className="text-xs text-gray-500">
                {getTimeAgo(review.timestamp)}
              </span>
            </div>
          </div>
        </div>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="w-8 h-8">
              <MoreVertical className="w-4 h-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            {isOwner ? (
              <>
                <DropdownMenuItem onClick={() => onEdit?.(review)}>
                  Edit Review
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => onDelete?.(review.id)} className="text-red-600">
                  Delete Review
                </DropdownMenuItem>
              </>
            ) : (
              <DropdownMenuItem onClick={() => onReport?.(review.id)}>
                <Flag className="w-4 h-4 mr-2" />
                Report Review
              </DropdownMenuItem>
            )}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      {review.title && (
        <h5 className="font-semibold text-gray-900 dark:text-white mb-2">
          {review.title}
        </h5>
      )}

      <p className="text-gray-700 dark:text-gray-300 mb-4 leading-relaxed">
        {review.comment}
      </p>

      {review.tags && review.tags.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-4">
          {review.tags.map(tag => (
            <Badge key={tag} variant="secondary" className="text-xs">
              {tag}
            </Badge>
          ))}
        </div>
      )}

      <div className="flex items-center gap-4 pt-4 border-t border-gray-100 dark:border-gray-700">
        <Button
          variant="ghost"
          size="sm"
          onClick={handleLike}
          className={liked ? "text-orange-600" : ""}
        >
          <ThumbsUp className={`w-4 h-4 mr-1 ${liked ? "fill-orange-600" : ""}`} />
          Helpful ({likeCount})
        </Button>
      </div>
    </motion.div>
  );
};

export const WriteReview = ({ onSubmit, eventId, loading = false }) => {
  const [rating, setRating] = useState(0);
  const [title, setTitle] = useState("");
  const [comment, setComment] = useState("");

  const handleSubmit = () => {
    if (rating === 0 || !comment.trim()) {
      return;
    }

    onSubmit?.({
      eventId,
      rating,
      title,
      comment,
      timestamp: new Date().toISOString()
    });

    // Reset form
    setRating(0);
    setTitle("");
    setComment("");
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-200 dark:border-gray-700">
      <h3 className="text-xl font-bold mb-4">Write a Review</h3>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-semibold mb-2">
            Your Rating <span className="text-red-500">*</span>
          </label>
          <StarRating rating={rating} onChange={setRating} size="lg" showValue={false} />
        </div>

        <div>
          <label className="block text-sm font-semibold mb-2">
            Review Title (Optional)
          </label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Sum up your experience"
            className="w-full px-4 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 focus:ring-2 focus:ring-orange-500 outline-none"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold mb-2">
            Your Review <span className="text-red-500">*</span>
          </label>
          <Textarea
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="Share your thoughts about this event..."
            rows={4}
            className="w-full resize-none"
          />
          <div className="text-xs text-gray-500 mt-1 text-right">
            {comment.length}/500 characters
          </div>
        </div>

        <Button
          onClick={handleSubmit}
          disabled={rating === 0 || !comment.trim() || loading}
          className="w-full bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white font-semibold py-3"
        >
          {loading ? "Submitting..." : "Submit Review"}
        </Button>
      </div>
    </div>
  );
};

export default { StarRating, RatingDistribution, ReviewCard, WriteReview };
