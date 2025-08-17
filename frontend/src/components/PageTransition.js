import React from "react";

const PageTransition = () => {
  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="relative">
        {/* Main spinning circle */}
        <div className="w-16 h-16 border-2 border-gray-200 rounded-full animate-spin">
          <div className="absolute top-1 left-1 w-14 h-14 border-2 border-gray-400 border-t-black rounded-full animate-spin-reverse"></div>
        </div>
        
        {/* Loading text */}
        <div className="mt-4 text-center">
          <p className="text-sm text-muted-foreground font-light animate-pulse">
            Loading...
          </p>
        </div>
      </div>
    </div>
  );
};

export default PageTransition;