import { Star, Users, Flame, Award } from "lucide-react";

export default function SocialProof() {
  return (
    <div className="w-full bg-surface border-y border-border/60 py-6 z-10 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-4 items-center justify-center divide-y md:divide-y-0 md:divide-x divide-border/60 text-center">
          
          {/* Active Members */}
          <div className="flex items-center justify-center gap-3 py-2 md:py-0">
            <Users className="w-6 h-6 text-accent" />
            <div className="text-left">
              <p className="text-xl md:text-2xl font-display font-bold text-white tracking-wide uppercase leading-none">
                1000+
              </p>
              <p className="text-xs font-sans font-semibold text-muted tracking-wider uppercase">
                Active Members
              </p>
            </div>
          </div>

          {/* Transformations */}
          <div className="flex items-center justify-center gap-3 py-4 md:py-0">
            <Flame className="w-6 h-6 text-accent" />
            <div className="text-left">
              <p className="text-xl md:text-2xl font-display font-bold text-white tracking-wide uppercase leading-none">
                500+
              </p>
              <p className="text-xs font-sans font-semibold text-muted tracking-wider uppercase">
                Transformations
              </p>
            </div>
          </div>

          {/* Google Rating */}
          <div className="flex items-center justify-center gap-3 py-2 md:py-0">
            <div className="flex text-accent">
              <Star className="w-5 h-5 fill-current" />
              <Star className="w-5 h-5 fill-current" />
              <Star className="w-5 h-5 fill-current" />
              <Star className="w-5 h-5 fill-current" />
              <Star className="w-5 h-5 fill-current" />
            </div>
            <div className="text-left">
              <p className="text-xl md:text-2xl font-display font-bold text-white tracking-wide uppercase leading-none">
                4.9 RATING
              </p>
              <p className="text-xs font-sans font-semibold text-muted tracking-wider uppercase">
                Google Reviews
              </p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
