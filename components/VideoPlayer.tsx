interface VideoPlayerProps {
    darkMode: boolean;
    videoId: string; // "LS3DsGsNQ-Q"
  }
  
  export default function VideoPlayer({ darkMode, videoId }: VideoPlayerProps) {
    return (
      <div
        className={`w-full aspect-video rounded-3xl overflow-hidden shadow-2xl border-4 ${
          darkMode ? "border-slate-800" : "border-white"
        }`}
      >
        <iframe
          className="w-full h-full bg-black"
          src={`https://www.youtube-nocookie.com/embed/${videoId}?rel=0&modestbranding=1&iv_load_policy=3`}
          title="YouTube video player"
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        ></iframe>
      </div>
    );
  }