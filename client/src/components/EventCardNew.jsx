import { motion } from "framer-motion";
import { 
  Calendar, 
  MapPin, 
  Users, 
  Bookmark, 
  Share2, 
  ExternalLink, 
  Clock,
  Sparkles,
  ArrowRight,
  BookmarkCheck
} from "lucide-react";
import * as React from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tooltip, TooltipTrigger, TooltipContent, TooltipProvider } from "@/components/ui/tooltip";
import { useToast } from "@/hooks/use-toast";
import { useUserManager } from "@/hooks/useUserManager";
import { useNavigate } from "react-router-dom";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuLabel
} from "@/components/ui/dropdown-menu";

const EventCardNew = ({
  id,
  title = "Untitled Event",
  organizer = "Unknown Organizer",
  description = "No description available",
  date = "TBD",
  time = "TBD",
  location = "TBD",
  tags = [],
  imageUrl = null,
  attendees = 0,
  registrationUrl = null
}) => {
  const { toast } = useToast();
  const navigate = useNavigate();
  const userManager = useUserManager();
  
  const [bookmarked, setBookmarked] = React.useState(() => 
    id ? userManager.isInWishlist(id) : false
  );
  const [isReminderSet, setIsReminderSet] = React.useState(() =>
    id ? userManager.hasReminder(id) : false
  );

  const handleBookmark = (e) => {
    e.stopPropagation();
    if (!id) return;

    const newState = !bookmarked;
    setBookmarked(newState);

    if (newState) {
      userManager.addToWishlist(id);
      toast({ 
        title: "Event bookmarked!", 
        description: "You can find this in your saved events.",
        duration: 2000
      });
    } else {
      userManager.removeFromWishlist(id);
      toast({ 
        title: "Bookmark removed", 
        description: "Event removed from your saved list.",
        duration: 2000
      });
    }
  };

  const shareEvent = (type) => {
    try {
      const origin = typeof window !== "undefined" ? window.location.origin : "";
      const url = `${origin}/event/${id}`;
      const text = `Check out ${title} - ${date} at ${location}`;
      
      if (type === "copy") {
        navigator.clipboard.writeText(url);
        toast({ title: "Link copied!", description: "Event link copied to clipboard." });
      } else if (type === "native" && navigator.share) {
        navigator.share({ title, text, url }).catch(() => {});
      }
    } catch (e) {
      console.error("Share error:", e);
    }
  };

  const handleCardClick = () => {
    if (id) {
      navigate(`/event/${id}`);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -8, transition: { duration: 0.2 } }}
      className="group relative cursor-pointer"
      onClick={handleCardClick}
    >
      {/* Card Container */}
      <div className="relative bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100 h-full">
        
        {/* Image Section */}
        <div className="relative h-48 overflow-hidden bg-gradient-to-br from-orange-100 via-pink-100 to-purple-100">
          {imageUrl ? (
            <img 
              src={imageUrl} 
              alt={title}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <Sparkles className="w-16 h-16 text-orange-300" />
            </div>
          )}
          
          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          
          {/* Top Actions */}
          <div className="absolute top-3 right-3 flex gap-2">
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={handleBookmark}
                    className="glass-effect p-2 rounded-full hover:bg-white/90 transition-all"
                  >
                    {bookmarked ? (
                      <BookmarkCheck className="w-5 h-5 text-orange-500 fill-orange-500" />
                    ) : (
                      <Bookmark className="w-5 h-5 text-gray-700" />
                    )}
                  </motion.button>
                </TooltipTrigger>
                <TooltipContent>
                  {bookmarked ? "Remove bookmark" : "Bookmark event"}
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={(e) => e.stopPropagation()}
                  className="glass-effect p-2 rounded-full hover:bg-white/90 transition-all"
                >
                  <Share2 className="w-5 h-5 text-gray-700" />
                </motion.button>
              </DropdownMenuTrigger>
              <DropdownMenuContent onClick={(e) => e.stopPropagation()}>
                <DropdownMenuLabel>Share Event</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={() => shareEvent("copy")}>
                  Copy Link
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => shareEvent("native")}>
                  Share
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          {/* Tags Badge */}
          {tags && tags.length > 0 && (
            <div className="absolute bottom-3 left-3">
              <Badge className="bg-white/90 text-orange-600 hover:bg-white border-0 shadow-md">
                {tags[0]}
              </Badge>
            </div>
          )}
        </div>

        {/* Content Section */}
        <div className="p-6 space-y-4">
          {/* Title & Organizer */}
          <div>
            <h3 className="text-xl font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-orange-600 transition-colors">
              {title}
            </h3>
            <p className="text-sm text-gray-500 font-medium">{organizer}</p>
          </div>

          {/* Description */}
          <p className="text-sm text-gray-600 line-clamp-2">
            {description}
          </p>

          {/* Event Details */}
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <Calendar className="w-4 h-4 text-orange-500" />
              <span>{date}</span>
              {time !== "TBD" && (
                <>
                  <Clock className="w-4 h-4 text-orange-500 ml-2" />
                  <span>{time}</span>
                </>
              )}
            </div>
            
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <MapPin className="w-4 h-4 text-orange-500" />
              <span className="line-clamp-1">{location}</span>
            </div>

            <div className="flex items-center gap-2 text-sm text-gray-600">
              <Users className="w-4 h-4 text-orange-500" />
              <span>{attendees} attendees</span>
            </div>
          </div>

          {/* Action Button */}
          <motion.div
            whileHover={{ x: 5 }}
            className="flex items-center justify-between pt-4 border-t border-gray-100"
          >
            <span className="text-sm font-semibold text-orange-600">View Details</span>
            <ArrowRight className="w-5 h-5 text-orange-600" />
          </motion.div>
        </div>

        {/* Hover Effect Border */}
        <div className="absolute inset-0 border-2 border-orange-500 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
      </div>
    </motion.div>
  );
};

export default EventCardNew;
