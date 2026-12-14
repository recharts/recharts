import{R as t}from"./iframe-beYmAKVB.js";import{R as p}from"./zIndexSlice-DWZJGoYD.js";import{C as m}from"./ComposedChart-DwyEU4N7.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as r}from"./Area-CturOtBg.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-ckr_OiI_.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-Dg3H_zvd.js";import"./index-DQRa0Pm9.js";import"./index-9gm3ekDv.js";import"./RechartsWrapper-BeGUQGqw.js";import"./axisSelectors-BqA0wG_j.js";import"./polarAxisSelectors-Dh5V9DUQ.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BX8BS_Ks.js";import"./index-52P0W9nk.js";import"./renderedTicksSlice-C5ZCQr63.js";import"./index-o0g-BDEH.js";import"./fillDefinitions-CLllpUjY.js";import"./CartesianChart-DYlnZ2u0.js";import"./chartDataContext-BMZLJnb2.js";import"./CategoricalChart-BqHwAD4v.js";import"./getRadiusAndStrokeWidthFromDot-C6C8Etcv.js";import"./Layer-D0v9KyCV.js";import"./dataEntryStyles-DduirTVo.js";import"./Label-yOCy1oGJ.js";import"./Text-oLtMopmd.js";import"./ZIndexLayer-rDT9BLxy.js";import"./ActivePoints-CD7a8Yp8.js";import"./Dot-XYpOGxBi.js";import"./types-mog1rw8M.js";import"./activeStyles-D5UiDrLI.js";import"./useAnimationId-MHZfR9lR.js";import"./Symbols-CaVUkoWc.js";import"./symbol-BB771C5H.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-D8YlIZgn.js";import"./ActiveShapeUtils-DppmQHeY.js";import"./Curve-BYQQ9NpI.js";import"./step-Dkbmhpbi.js";import"./useEffectiveDataKey-BVeLpo_A.js";const tt={title:"Examples/cartesian/Area/With Fill Pattern"},[s,i]=[600,300],e={render:()=>t.createElement(p,{width:"100%",height:i},t.createElement(m,{width:s,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},t.createElement("defs",null,t.createElement("pattern",{id:"left",width:"12",height:"4",patternUnits:"userSpaceOnUse"},t.createElement("rect",{width:"4",height:"4",fill:"#8884d8"})),t.createElement("pattern",{id:"right",width:"8",height:"4",patternUnits:"userSpaceOnUse",patternTransform:"rotate(45)"},t.createElement("rect",{width:"4",height:"4",fill:"#82ca9d"}))),t.createElement(r,{type:"monotone",dataKey:"x",stroke:"#8884d8",fillOpacity:1,fill:"url(#left)"}),t.createElement(r,{type:"monotone",dataKey:"y",stroke:"#82ca9d",fillOpacity:1,fill:"url(#right)"})))},et=["FillPattern"];var o,a,n;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
