import { jsx } from "react/jsx-runtime";
import { cn } from "@/lib/utils";

function Skeleton({ className, ...props }) {
  return /* @__PURE__ */ jsx("div", { className: cn("animate-pulse rounded-md bg-muted", className), ...props });
}

// Event Card Skeleton
function EventCardSkeleton() {
  return /* @__PURE__ */ jsx("div", { className: "bg-white rounded-3xl shadow-lg overflow-hidden border border-gray-100 h-full", children: [
    /* @__PURE__ */ jsx(Skeleton, { className: "h-48 w-full rounded-none" }),
    /* @__PURE__ */ jsx("div", { className: "p-6 space-y-4", children: [
      /* @__PURE__ */ jsx("div", { children: [
        /* @__PURE__ */ jsx(Skeleton, { className: "h-6 w-full mb-2" }),
        /* @__PURE__ */ jsx(Skeleton, { className: "h-4 w-2/3" })
      ]}),
      /* @__PURE__ */ jsx(Skeleton, { className: "h-16 w-full" }),
      /* @__PURE__ */ jsx("div", { className: "space-y-2", children: [
        /* @__PURE__ */ jsx(Skeleton, { className: "h-4 w-full" }),
        /* @__PURE__ */ jsx(Skeleton, { className: "h-4 w-full" }),
        /* @__PURE__ */ jsx(Skeleton, { className: "h-4 w-2/3" })
      ]})
    ]})
  ]});
}

// Page Loading Component
function PageLoader({ text = "Loading..." }) {
  return /* @__PURE__ */ jsx("div", { className: "flex flex-col items-center justify-center min-h-[400px] space-y-4", children: [
    /* @__PURE__ */ jsx("div", { className: "relative", children: [
      /* @__PURE__ */ jsx("div", { className: "w-16 h-16 border-4 border-orange-200 border-t-orange-500 rounded-full animate-spin" }),
      /* @__PURE__ */ jsx("div", { className: "absolute inset-0 w-16 h-16 border-4 border-transparent border-r-orange-300 rounded-full animate-spin animation-delay-2000" })
    ]}),
    /* @__PURE__ */ jsx("p", { className: "text-lg font-medium text-gray-600 animate-pulse", children: text })
  ]});
}

// Stats Card Skeleton
function StatsCardSkeleton() {
  return /* @__PURE__ */ jsx("div", { className: "bg-white rounded-2xl shadow-lg p-6 border border-gray-100", children: 
    /* @__PURE__ */ jsx("div", { className: "flex items-center justify-between", children: [
      /* @__PURE__ */ jsx("div", { className: "space-y-2 flex-1", children: [
        /* @__PURE__ */ jsx(Skeleton, { className: "h-4 w-24" }),
        /* @__PURE__ */ jsx(Skeleton, { className: "h-8 w-32" })
      ]}),
      /* @__PURE__ */ jsx(Skeleton, { className: "h-12 w-12 rounded-xl" })
    ]})
  });
}

export {
  Skeleton,
  EventCardSkeleton,
  PageLoader,
  StatsCardSkeleton
};

