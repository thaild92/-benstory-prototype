import { ImageResponse } from "next/og";
export const size = { width: 64, height: 64 };
export const contentType = "image/png";
export default function Icon() {
  return new ImageResponse(<div style={{height:"100%", width:"100%", background:"#6240b9",color:"white",borderRadius:14,fontSize:40,fontWeight:700,display:"flex",alignItems:"center",justifyContent:"center"}}>B.</div>,size);
}
