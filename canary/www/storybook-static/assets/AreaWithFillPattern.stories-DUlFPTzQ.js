import{R as t}from"./iframe-CzBEbYhj.js";import{R as p}from"./zIndexSlice-Bf3bXajj.js";import{C as m}from"./ComposedChart-FLZARPFk.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as r}from"./Area-BTY_jFUd.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Bo0t7wWm.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-PZpQY1KK.js";import"./index-D4Tw54oW.js";import"./index-TuTZFmRt.js";import"./RechartsWrapper-DBbqsWe5.js";import"./axisSelectors-CdiUpbI0.js";import"./polarAxisSelectors-CB_oOTX-.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DakjNN4B.js";import"./index-By-L_dUL.js";import"./index-0IIa88Vj.js";import"./renderedTicksSlice-BDGSNRca.js";import"./index-BMa8RP32.js";import"./fillDefinitions-Bz05taga.js";import"./CartesianChart-fNBdGPzw.js";import"./chartDataContext-DH-BeFvI.js";import"./CategoricalChart-DL195hTi.js";import"./getRadiusAndStrokeWidthFromDot-DbSByd9n.js";import"./Layer-bIqPQFBm.js";import"./dataEntryStyles-BP3G2PHI.js";import"./Label-Be2vFfQW.js";import"./Text-D-4YgFhn.js";import"./ZIndexLayer-yvl452b0.js";import"./ActivePoints-D0vc4miW.js";import"./Dot-6xhl20bg.js";import"./types-Bs3UE4sH.js";import"./activeStyles-BzjAMXix.js";import"./useAnimationId-BoCQ-5uY.js";import"./Symbols-dof-vXoy.js";import"./symbol-Dr9m12Jp.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-CSEy3c6g.js";import"./ActiveShapeUtils-BweuAsCT.js";import"./Curve-CCN6jEkF.js";import"./step-CoWKRSyU.js";import"./useZoomAwareAnimation-DMEsvxre.js";import"./useEffectiveDataKey-C0ddQlJl.js";const et={title:"Examples/cartesian/Area/With Fill Pattern"},[s,i]=[600,300],e={render:()=>t.createElement(p,{width:"100%",height:i},t.createElement(m,{width:s,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},t.createElement("defs",null,t.createElement("pattern",{id:"left",width:"12",height:"4",patternUnits:"userSpaceOnUse"},t.createElement("rect",{width:"4",height:"4",fill:"#8884d8"})),t.createElement("pattern",{id:"right",width:"8",height:"4",patternUnits:"userSpaceOnUse",patternTransform:"rotate(45)"},t.createElement("rect",{width:"4",height:"4",fill:"#82ca9d"}))),t.createElement(r,{type:"monotone",dataKey:"x",stroke:"#8884d8",fillOpacity:1,fill:"url(#left)"}),t.createElement(r,{type:"monotone",dataKey:"y",stroke:"#82ca9d",fillOpacity:1,fill:"url(#right)"})))},rt=["FillPattern"];var o,a,n;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
}`,...(n=(a=e.parameters)==null?void 0:a.docs)==null?void 0:n.source}}};export{e as FillPattern,rt as __namedExportsOrder,et as default};
