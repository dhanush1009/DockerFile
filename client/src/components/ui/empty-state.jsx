import React from "react";
import { motion } from "framer-motion";
import { Inbox, Search, Calendar, Users, BookOpen, Briefcase } from "lucide-react";
import { AnimatedButton } from "./animated-button";

export const EmptyState = ({ 
  icon: Icon = Inbox,
  title = "No items found",
  description = "There's nothing here yet. Start by adding some items.",
  actionLabel,
  onAction,
  illustration
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="flex flex-col items-center justify-center min-h-[400px] p-8"
    >
      <div className="relative mb-6">
        {/* Decorative circles */}
        <div className="absolute -inset-4 bg-gradient-to-r from-orange-100 via-pink-100 to-purple-100 rounded-full blur-2xl opacity-30 animate-pulse"></div>
        
        {/* Icon or illustration */}
        {illustration ? (
          <img src={illustration} alt="Empty state" className="w-64 h-64 object-contain relative z-10" />
        ) : (
          <motion.div
            animate={{ 
              y: [0, -10, 0],
              rotate: [0, 5, 0, -5, 0]
            }}
            transition={{ 
              duration: 4, 
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="relative z-10"
          >
            <div className="w-32 h-32 bg-gradient-to-br from-orange-100 to-pink-100 rounded-3xl flex items-center justify-center shadow-xl">
              <Icon className="w-16 h-16 text-orange-400" />
            </div>
          </motion.div>
        )}
      </div>

      <h3 className="text-2xl font-bold text-gray-900 mb-2 text-center">
        {title}
      </h3>
      
      <p className="text-gray-500 text-center max-w-md mb-6">
        {description}
      </p>

      {actionLabel && onAction && (
        <AnimatedButton onClick={onAction} variant="primary">
          {actionLabel}
        </AnimatedButton>
      )}
    </motion.div>
  );
};

export const SearchEmptyState = ({ searchQuery, onClear }) => (
  <EmptyState
    icon={Search}
    title={`No results for "${searchQuery}"`}
    description="Try adjusting your search or filters to find what you're looking for."
    actionLabel="Clear search"
    onAction={onClear}
  />
);

export const EventsEmptyState = ({ onCreateEvent }) => (
  <EmptyState
    icon={Calendar}
    title="No events yet"
    description="Start discovering amazing events or create your own to share with the community."
    actionLabel="Browse Events"
    onAction={onCreateEvent}
  />
);

export const ApplicationsEmptyState = ({ onBrowseJobs }) => (
  <EmptyState
    icon={Briefcase}
    title="No applications yet"
    description="You haven't applied to any jobs yet. Browse available positions and start your journey."
    actionLabel="Browse Jobs"
    onAction={onBrowseJobs}
  />
);

export const MentorsEmptyState = ({ onFindMentors }) => (
  <EmptyState
    icon={Users}
    title="No mentors found"
    description="Discover experienced mentors who can guide you on your learning journey."
    actionLabel="Find Mentors"
    onAction={onFindMentors}
  />
);

export default EmptyState;
