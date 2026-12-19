import profile from "../assets/profile-picture2.jpg";
import Reveal from "./Reveal";

const ProfileCard = () => {
  return (
    <Reveal className="relative flex justify-center lg:justify-start">
      <div className="relative w-64 sm:w-72 lg:w-80">
        <div className="absolute -inset-4 rounded-[2rem] border border-lime/20 rotate-3" />
        <div className="absolute -top-6 -right-6 h-24 w-24 rounded-full border border-lime/30 bg-lime/5 float-slow" />
        <div
          className="absolute -bottom-4 -left-6 h-16 w-16 rounded-full bg-lime/15 blur-sm float-slow"
          style={{ animationDelay: "1.5s" }}
        />

        <div className="relative h-80 sm:h-[22rem] lg:h-[26rem] rounded-[1.75rem] overflow-hidden border border-white/10 bg-navy-800 shadow-[0_20px_60px_rgba(0,0,0,0.45)]">
          <div className="absolute inset-0 bg-gradient-to-t from-navy-900/70 via-transparent to-transparent z-10" />
          <img
            src={profile}
            alt="Rahel Temesgen portrait"
            className="w-full h-full object-cover object-top"
          />
          <div className="absolute bottom-4 left-4 right-4 z-20">
            <div className="glass-panel rounded-xl px-4 py-3 flex items-center justify-between gap-3">
              <div>
                <p className="text-xs text-cloud-dim">Based in</p>
                <p className="text-sm font-medium text-cloud">Ethiopia</p>
              </div>
              <span className="inline-flex items-center gap-2 text-xs font-medium text-lime">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-lime opacity-60"></span>
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-lime"></span>
                </span>
                Open to work
              </span>
            </div>
          </div>
        </div>
      </div>
    </Reveal>
  );
};

export default ProfileCard;
