import { useEventListener } from "expo";
import { useVideoPlayer, VideoView } from "expo-video";
import { cssInterop } from "nativewind";

cssInterop(VideoView, { className: "style" });

// Plays one video. `autoPlay` starts it at once, `controls` shows the
// player's own controls, and `onEnd` runs when the video finishes.
const VideoPlayer = ({
  uri,
  className,
  contentFit = "contain",
  autoPlay = false,
  controls = false,
  onEnd,
}) => {
  const player = useVideoPlayer(uri, (p) => {
    if (autoPlay) p.play();
  });

  useEventListener(player, "playToEnd", () => {
    if (onEnd) onEnd();
  });

  return (
    <VideoView
      player={player}
      className={className}
      contentFit={contentFit}
      nativeControls={controls}
    />
  );
};

export default VideoPlayer;
