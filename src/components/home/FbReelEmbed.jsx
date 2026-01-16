import { useEffect } from "react";

export default function FbReelEmbed({url}) {
  return (
    <>
      <iframe width="100%" height="370" style={{borderRadius: 30}} src={`https://www.facebook.com/plugins/video.php?href=${url}&autoplay=true`} />
    </>
  );
}