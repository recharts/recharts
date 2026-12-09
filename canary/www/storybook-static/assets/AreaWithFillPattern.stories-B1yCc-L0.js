import{R as t}from"./iframe-DyHKNaMK.js";import{R as p}from"./zIndexSlice-BlcmPhMi.js";import{C as m}from"./ComposedChart-C0OUV0CE.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as r}from"./Area-BsDs31a_.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-C4DL3ybz.js";import"./get-DleaNqK5.js";import"./redux-toolkit.esm-BZX0tr8e.js";import"./index-1fhb19Rb.js";import"./index-CaLsCO79.js";import"./RechartsWrapper-Bo5hHSF6.js";import"./axisSelectors-BhaTcKSs.js";import"./polarAxisSelectors-CCOI8frb.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BzAB-CPY.js";import"./index-DnYuFd0J.js";import"./renderedTicksSlice-C_JI-UEZ.js";import"./index-20-QTE1-.js";import"./fillDefinitions-CCvaCytZ.js";import"./CartesianChart-DTDcxvoU.js";import"./chartDataContext-CI86d71_.js";import"./CategoricalChart-DEy-o97x.js";import"./getRadiusAndStrokeWidthFromDot-rGJD8Yod.js";import"./Layer-CRSFQson.js";import"./dataEntryStyles-CjAPjED6.js";import"./Label-BAqIxeys.js";import"./Text-BEmQTkHG.js";import"./ZIndexLayer-DUlP2W9e.js";import"./ActivePoints-D82duBXn.js";import"./Dot-CgcHvNEp.js";import"./types-Hb2DYnXt.js";import"./activeStyles-Oy7x7z-o.js";import"./useAnimationId-CVSp02To.js";import"./Symbols-UNi2EuAI.js";import"./symbol-DTpHXndG.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-oFD7cs0X.js";import"./ActiveShapeUtils-DSuDYUj9.js";import"./Curve-n9C-wtq4.js";import"./step-BiyKUkmx.js";import"./useEffectiveDataKey-KManJDKP.js";const tt={title:"Examples/cartesian/Area/With Fill Pattern"},[s,i]=[600,300],e={render:()=>t.createElement(p,{width:"100%",height:i},t.createElement(m,{width:s,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},t.createElement("defs",null,t.createElement("pattern",{id:"left",width:"12",height:"4",patternUnits:"userSpaceOnUse"},t.createElement("rect",{width:"4",height:"4",fill:"#8884d8"})),t.createElement("pattern",{id:"right",width:"8",height:"4",patternUnits:"userSpaceOnUse",patternTransform:"rotate(45)"},t.createElement("rect",{width:"4",height:"4",fill:"#82ca9d"}))),t.createElement(r,{type:"monotone",dataKey:"x",stroke:"#8884d8",fillOpacity:1,fill:"url(#left)"}),t.createElement(r,{type:"monotone",dataKey:"y",stroke:"#82ca9d",fillOpacity:1,fill:"url(#right)"})))},et=["FillPattern"];var o,a,n;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
