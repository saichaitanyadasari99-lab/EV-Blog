import { ImageResponse } from "next/og";
export const dynamic = "force-static";
export function GET() {
  return new ImageResponse(<div style={{display:"flex",width:"100%",height:"100%",background:"#082f39",color:"#f3fcff",padding:"64px 78px",flexDirection:"column",justifyContent:"space-between"}}>
    <div style={{display:"flex",fontSize:38,fontWeight:700,color:"#92eee0"}}>EVPulse  /  Engineering challenge</div>
    <div style={{display:"flex",fontSize:88,fontWeight:700,lineHeight:1.08,letterSpacing:"-3px"}}>Can you score 5/5 on EV batteries and charging?</div>
    <div style={{display:"flex",fontSize:36,color:"#92eee0"}}>2 minutes   ·   Worked answers   ·   No signup</div>
  </div>,{width:1200,height:630});
}
