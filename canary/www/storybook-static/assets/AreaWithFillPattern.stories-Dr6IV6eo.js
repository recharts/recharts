import{R as t}from"./iframe-4zf67emj.js";import{R as p}from"./zIndexSlice-CmnnOi26.js";import{C as m}from"./ComposedChart-CqFDIZGa.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as r}from"./Area-DLmuv3sq.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CihUTLhq.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-DZyS0Lr6.js";import"./index-BAEVwyXN.js";import"./index-PxkqdKd3.js";import"./RechartsWrapper-Dlp0hNs7.js";import"./axisSelectors-_Vyk1mmq.js";import"./polarAxisSelectors-BTopoysG.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CuWI-LPT.js";import"./index-_cYtadyh.js";import"./renderedTicksSlice-67Voeft4.js";import"./index-BA_V5-FP.js";import"./fillDefinitions-B1fP5j6n.js";import"./CartesianChart-BOKfX9HA.js";import"./chartDataContext-Cw639oKW.js";import"./CategoricalChart-DtKeds1M.js";import"./getRadiusAndStrokeWidthFromDot-rGCVchZp.js";import"./Layer-Bdq-vJFd.js";import"./dataEntryStyles-sjWgDQU3.js";import"./Label-CZvAgb7-.js";import"./Text-BT0ZFNGA.js";import"./ZIndexLayer-DdbU7yhm.js";import"./ActivePoints-B0pBxpcQ.js";import"./Dot-N9uOT-dQ.js";import"./types-DeALNHLN.js";import"./activeStyles-CnGsf2vd.js";import"./useAnimationId-DSlwhIlk.js";import"./Symbols-CV-PDJU9.js";import"./symbol-CkIbqGTB.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-BQTJysrc.js";import"./ActiveShapeUtils-C3MK-2tG.js";import"./Curve-o8h9uAG7.js";import"./step-CBFZxUxs.js";import"./useEffectiveDataKey-D3QgqKrQ.js";const tt={title:"Examples/cartesian/Area/With Fill Pattern"},[s,i]=[600,300],e={render:()=>t.createElement(p,{width:"100%",height:i},t.createElement(m,{width:s,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},t.createElement("defs",null,t.createElement("pattern",{id:"left",width:"12",height:"4",patternUnits:"userSpaceOnUse"},t.createElement("rect",{width:"4",height:"4",fill:"#8884d8"})),t.createElement("pattern",{id:"right",width:"8",height:"4",patternUnits:"userSpaceOnUse",patternTransform:"rotate(45)"},t.createElement("rect",{width:"4",height:"4",fill:"#82ca9d"}))),t.createElement(r,{type:"monotone",dataKey:"x",stroke:"#8884d8",fillOpacity:1,fill:"url(#left)"}),t.createElement(r,{type:"monotone",dataKey:"y",stroke:"#82ca9d",fillOpacity:1,fill:"url(#right)"})))},et=["FillPattern"];var o,a,n;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
  render: () => {
    return <ResponsiveContainer width="100%" height={surfaceHeight}>
        <ComposedChart width={surfaceWidth} height={surfaceHeight} margin={{
        top: 20,
        right: 20,
        bottom: 20,
        left: 20
      }} data={coordinateWithValueData}>
          <defs>
            <pattern id="left" width="12" height="4" patternUnits="userSpaceOnUse">
              <rect width="4" height="4" fill="#8884d8" />
            </pattern>
            <pattern id="right" width="8" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
              <rect width="4" height="4" fill="#82ca9d" />
            </pattern>
          </defs>
          <Area type="monotone" dataKey="x" stroke="#8884d8" fillOpacity={1} fill="url(#left)" />
          <Area type="monotone" dataKey="y" stroke="#82ca9d" fillOpacity={1} fill="url(#right)" />
        </ComposedChart>
      </ResponsiveContainer>;
  }
}`,...(n=(a=e.parameters)==null?void 0:a.docs)==null?void 0:n.source}}};export{e as FillPattern,et as __namedExportsOrder,tt as default};
