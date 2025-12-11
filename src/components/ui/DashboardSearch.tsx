"use client";
import React from "react";
import { FiSearch } from "react-icons/fi";

const DashboardSearch = () => {
    return (
        <div className="relative flex items-center w-full max-w-sm">
            <FiSearch className="absolute left-3 text-base text-gray-400" />
            <input
                type="text"
                placeholder="Search"
                className="
          w-full
          pl-10 pr-20
          py-2
          rounded-lg
          border
          border-gray-700
          bg-gray-900
          text-gray-300
          placeholder-gray-500
          focus:outline-none
          focus:ring-2
          focus:ring-gray-600
          focus:border-transparent
          transition-all
          text-sm
        "
            />
            <div className="absolute right-3 flex items-center gap-1">
                <kbd className="px-2 py-0.5 text-xs font-medium text-gray-400 bg-gray-800 border border-gray-700 rounded">
                    ⌘
                </kbd>
                <kbd className="px-2 py-0.5 text-xs font-medium text-gray-400 bg-gray-800 border border-gray-700 rounded">
                    K
                </kbd>
            </div>
        </div>
    );
};

export default DashboardSearch;
