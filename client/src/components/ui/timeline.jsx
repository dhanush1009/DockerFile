import React from "react";
import { motion } from "framer-motion";
import { Check, Circle, Clock, Calendar, MapPin, Users } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export const Timeline = ({ items = [], orientation = "vertical" }) => {
  if (orientation === "horizontal") {
    return <HorizontalTimeline items={items} />;
  }
  return <VerticalTimeline items={items} />;
};

const VerticalTimeline = ({ items }) => {
  return (
    <div className="relative space-y-8">
      {items.map((item, index) => (
        <TimelineItem key={item.id || index} item={item} index={index} />
      ))}
    </div>
  );
};

const TimelineItem = ({ item, index }) => {
  const getIcon = () => {
    if (item.icon) return item.icon;
    if (item.status === "completed") return Check;
    if (item.status === "active") return Clock;
    return Circle;
  };

  const Icon = getIcon();

  const getStatusColor = () => {
    switch (item.status) {
      case "completed": return "bg-green-500";
      case "active": return "bg-orange-500";
      case "upcoming": return "bg-gray-300 dark:bg-gray-600";
      default: return "bg-blue-500";
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.1 }}
      className="relative flex gap-6 group"
    >
      {/* Timeline Line */}
      <div className="absolute left-6 top-12 bottom-0 w-0.5 bg-gray-200 dark:bg-gray-700 -z-10" />

      {/* Icon Container */}
      <div className="relative flex-shrink-0">
        <motion.div
          whileHover={{ scale: 1.1 }}
          className={`w-12 h-12 rounded-full ${getStatusColor()} flex items-center justify-center shadow-lg z-10`}
        >
          <Icon className="w-6 h-6 text-white" />
        </motion.div>
        
        {/* Pulse animation for active items */}
        {item.status === "active" && (
          <motion.div
            animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="absolute inset-0 rounded-full bg-orange-500"
          />
        )}
      </div>

      {/* Content */}
      <div className="flex-1 pb-8">
        <motion.div
          whileHover={{ y: -2 }}
          className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-md border border-gray-100 dark:border-gray-700 hover:shadow-xl transition-all"
        >
          {/* Header */}
          <div className="flex items-start justify-between mb-3">
            <div className="flex-1">
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1">
                {item.title}
              </h3>
              {item.subtitle && (
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {item.subtitle}
                </p>
              )}
            </div>
            {item.badge && (
              <Badge variant={item.status === "completed" ? "default" : "secondary"}>
                {item.badge}
              </Badge>
            )}
          </div>

          {/* Description */}
          {item.description && (
            <p className="text-gray-700 dark:text-gray-300 mb-4 leading-relaxed">
              {item.description}
            </p>
          )}

          {/* Meta Information */}
          <div className="flex flex-wrap gap-4 text-sm text-gray-600 dark:text-gray-400">
            {item.date && (
              <div className="flex items-center gap-1">
                <Calendar className="w-4 h-4" />
                <span>{item.date}</span>
              </div>
            )}
            {item.time && (
              <div className="flex items-center gap-1">
                <Clock className="w-4 h-4" />
                <span>{item.time}</span>
              </div>
            )}
            {item.location && (
              <div className="flex items-center gap-1">
                <MapPin className="w-4 h-4" />
                <span>{item.location}</span>
              </div>
            )}
            {item.participants && (
              <div className="flex items-center gap-1">
                <Users className="w-4 h-4" />
                <span>{item.participants} participants</span>
              </div>
            )}
          </div>

          {/* Additional Content */}
          {item.content && (
            <div className="mt-4 pt-4 border-t border-gray-100 dark:border-gray-700">
              {item.content}
            </div>
          )}
        </motion.div>
      </div>
    </motion.div>
  );
};

const HorizontalTimeline = ({ items }) => {
  return (
    <div className="relative overflow-x-auto pb-8">
      <div className="flex gap-4 min-w-max px-4">
        {items.map((item, index) => (
          <HorizontalTimelineItem key={item.id || index} item={item} index={index} isLast={index === items.length - 1} />
        ))}
      </div>
    </div>
  );
};

const HorizontalTimelineItem = ({ item, index, isLast }) => {
  const Icon = item.icon || Circle;

  const getStatusColor = () => {
    switch (item.status) {
      case "completed": return "bg-green-500";
      case "active": return "bg-orange-500";
      case "upcoming": return "bg-gray-300 dark:bg-gray-600";
      default: return "bg-blue-500";
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className="relative flex flex-col items-center min-w-[250px]"
    >
      {/* Connecting Line */}
      {!isLast && (
        <div className="absolute top-6 left-1/2 w-full h-0.5 bg-gray-200 dark:bg-gray-700 -z-10" />
      )}

      {/* Icon */}
      <motion.div
        whileHover={{ scale: 1.1 }}
        className={`w-12 h-12 rounded-full ${getStatusColor()} flex items-center justify-center shadow-lg mb-4 z-10 bg-white dark:bg-gray-800`}
      >
        <Icon className="w-6 h-6 text-white" />
      </motion.div>

      {/* Card */}
      <motion.div
        whileHover={{ y: -5 }}
        className="w-full bg-white dark:bg-gray-800 rounded-xl p-4 shadow-md border border-gray-100 dark:border-gray-700 hover:shadow-xl transition-all"
      >
        <h4 className="font-bold text-sm text-gray-900 dark:text-white mb-1">
          {item.title}
        </h4>
        {item.date && (
          <p className="text-xs text-gray-500 dark:text-gray-400 mb-2">
            {item.date}
          </p>
        )}
        {item.description && (
          <p className="text-xs text-gray-600 dark:text-gray-300 line-clamp-2">
            {item.description}
          </p>
        )}
      </motion.div>
    </motion.div>
  );
};

export const EventTimeline = ({ events = [] }) => {
  const timelineItems = events.map(event => ({
    id: event.id,
    title: event.name,
    subtitle: event.organizer,
    description: event.description,
    date: event.date,
    time: event.time,
    location: event.location,
    participants: event.attendees,
    status: event.status || "upcoming",
    badge: event.category
  }));

  return <Timeline items={timelineItems} />;
};

export const ProcessTimeline = ({ 
  steps = [],
  currentStep = 0,
  orientation = "vertical" 
}) => {
  const timelineItems = steps.map((step, index) => ({
    id: index,
    title: step.title,
    description: step.description,
    status: index < currentStep ? "completed" : index === currentStep ? "active" : "upcoming",
    badge: `Step ${index + 1}`
  }));

  return <Timeline items={timelineItems} orientation={orientation} />;
};

export default Timeline;
