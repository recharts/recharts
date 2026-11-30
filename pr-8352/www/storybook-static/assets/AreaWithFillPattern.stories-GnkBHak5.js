import{R as t}from"./iframe-B4yh2FVs.js";import{R as p}from"./zIndexSlice-DPAduVPK.js";import{C as m}from"./ComposedChart-DJe9V403.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as r}from"./Area-DAne2BOQ.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DUFt5jwo.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-C8j-R-QU.js";import"./index-Cju0Bgk5.js";import"./index-CTDQp-o3.js";import"./RechartsWrapper-DAZ0AKJC.js";import"./axisSelectors-D1v0TlAL.js";import"./polarAxisSelectors-Vc_o3rPc.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-CbNldee1.js";import"./index-D0qX2dpI.js";import"./index-zz9ICnW3.js";import"./renderedTicksSlice-ByQNEs7U.js";import"./index-WAeiQzN4.js";import"./fillDefinitions-DKzCkUjs.js";import"./CartesianChart-DJw9V3Z_.js";import"./chartDataContext-CnnCxC6r.js";import"./CategoricalChart-CK-fUtCL.js";import"./getRadiusAndStrokeWidthFromDot-2bpdQjDD.js";import"./Layer-B4HJyDhX.js";import"./dataEntryStyles-Ct8xIiWc.js";import"./Label-BXmCYCHN.js";import"./Text-BIIgAYof.js";import"./ZIndexLayer-CSyJzwDR.js";import"./ActivePoints-CFh2V9aS.js";import"./Dot-C4vc7wkh.js";import"./types-DN-y5iUS.js";import"./activeStyles-DU539XNG.js";import"./useAnimationId-DERU0F1l.js";import"./Symbols-CZjAFS7h.js";import"./symbol-CEcHBDzR.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-DxF7v8_o.js";import"./ActiveShapeUtils-Baoqfb9F.js";import"./Curve-DS008VMl.js";import"./step-BPg95oj7.js";import"./useEffectiveDataKey-CjPbl6iy.js";const tt={title:"Examples/cartesian/Area/With Fill Pattern"},[s,i]=[600,300],e={render:()=>t.createElement(p,{width:"100%",height:i},t.createElement(m,{width:s,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},t.createElement("defs",null,t.createElement("pattern",{id:"left",width:"12",height:"4",patternUnits:"userSpaceOnUse"},t.createElement("rect",{width:"4",height:"4",fill:"#8884d8"})),t.createElement("pattern",{id:"right",width:"8",height:"4",patternUnits:"userSpaceOnUse",patternTransform:"rotate(45)"},t.createElement("rect",{width:"4",height:"4",fill:"#82ca9d"}))),t.createElement(r,{type:"monotone",dataKey:"x",stroke:"#8884d8",fillOpacity:1,fill:"url(#left)"}),t.createElement(r,{type:"monotone",dataKey:"y",stroke:"#82ca9d",fillOpacity:1,fill:"url(#right)"})))},et=["FillPattern"];var o,a,n;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
