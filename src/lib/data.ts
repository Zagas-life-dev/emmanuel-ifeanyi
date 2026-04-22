export type VideoItemProps = {
  id: string;
  label: string;
  icon: string;
  bgClass: "cellCar" | "cellTalk" | "cellMusic";
  isHero?: boolean;
  publicId?: string; // Cloudinary public ID
  srcUrl: string; // The full URL
  color: string; // Predominant color for hover effect
};

export const videos: VideoItemProps[] = [
  { 
    id: "1", 
    label: "Car Edit", 
    icon: "🚗", 
    bgClass: "cellCar", 
    isHero: true,
    publicId: "toyota_rodqn1",
    srcUrl: "https://res.cloudinary.com/ddnlbizum/video/upload/v1776813949/toyota_rodqn1.mp4",
    color: "#E63946"
  },
  { 
    id: "4", 
    label: "Talking Video", 
    icon: "🎙", 
    bgClass: "cellTalk", 
    publicId: "snaptik_7460964464670592261_v3_whvl0v",
    srcUrl: "https://res.cloudinary.com/ddnlbizum/video/upload/v1776815461/snaptik_7460964464670592261_v3_whvl0v.mp4",
    color: "#F1FAEE"
  },
    { 
    id: "3", 
    label: "Car Edit", 
    icon: "🚗", 
    bgClass: "cellCar", 
    publicId: "honda_a4k1rj",
    srcUrl: "https://res.cloudinary.com/ddnlbizum/video/upload/v1776813951/honda_a4k1rj.mp4",
    color: "#E63946"
  },
  { 
    id: "7", 
    label: "Car Edit", 
    icon: "🚗", 
    bgClass: "cellCar", 
    publicId: "lexus_ijapau",
    srcUrl: "https://res.cloudinary.com/ddnlbizum/video/upload/v1776813956/lexus_ijapau.mp4",
    color: "#A8DADC"
  },

  { 
    id: "6", 
    label: "Talking Video", 
    icon: "🎙", 
    bgClass: "cellTalk", 
    publicId: "jap_af_h6idkz",
    srcUrl: "https://res.cloudinary.com/ddnlbizum/video/upload/v1776813954/jap_af_h6idkz.mp4",
    color: "#1D3557"
  },
  { 
    id: "2", 
    label: "Talking Video", 
    icon: "🎙", 
    bgClass: "cellTalk", 
    publicId: "ai_min_palyxo",
    srcUrl: "https://res.cloudinary.com/ddnlbizum/video/upload/v1776813956/ai_min_palyxo.mp4",
    color: "#457B9D"
    
  },
  { 
    id: "8", 
    label: "Car Edit", 
    icon: "🚗", 
    bgClass: "cellCar", 
    publicId: "car_bmw_qive1t",
    srcUrl: "https://res.cloudinary.com/ddnlbizum/video/upload/v1776813958/car_bmw_qive1t.mp4",
    color: "#FFB703"
  },
];
