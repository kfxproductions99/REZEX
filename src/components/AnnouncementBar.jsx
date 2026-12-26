import React from 'react';
import { announcements } from '../data/storeData';
import { Link } from 'react-router-dom';

export default function AnnouncementBar() {
  // We duplicate the list to ensure seamless infinite looping without gaps
  const doubledAnnouncements = [...announcements, ...announcements, ...announcements, ...announcements];

  return (
    <div className="bg-black text-white text-xs tracking-wider uppercase font-medium overflow-hidden border-b border-neutral-800 z-40 select-none py-2.5">
      <div className="marquee-container flex overflow-hidden whitespace-nowrap">
        <div className="marquee-track flex items-center space-x-8 animate-marquee">
          {doubledAnnouncements.map((msg, idx) => (
            <div key={idx} className="flex items-center space-x-6 flex-shrink-0">
              <span className="text-neutral-200 hover:text-white transition-colors cursor-pointer text-[11px] md:text-xs">
                {msg.includes('SHOP NOW') ? (
                  <Link to="/collections/latest-collection" className="underline underline-offset-4 font-bold text-white">
                    {msg}
                  </Link>
                ) : (
                  msg
                )}
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-white/40 block flex-shrink-0" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
