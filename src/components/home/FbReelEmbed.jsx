import { useEffect, useState } from "react";

export default function FbReelEmbed({url}) {
  const [link, setLink] = useState("");
  useEffect(() => {
    if (url.includes("youtube")) {
      const splitString = url.splits("v=");
      if(splitString.length > 1){
        setLink(`https://www.youtube.com/embed/${splitString}`);
      }
    } else {
      setLink(`https://www.facebook.com/plugins/video.php?href=${url}&autoplay=true`);
    }
  },[])
  
  return (
    <>
      <iframe width="100%" height="370" style={{borderRadius: 30}} src={link} />
    </>
  );
}