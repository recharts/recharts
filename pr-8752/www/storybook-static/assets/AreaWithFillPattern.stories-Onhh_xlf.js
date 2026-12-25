import{R as t}from"./iframe-B8K5TGVf.js";import{R as p}from"./zIndexSlice-Dm1PeB5d.js";import{C as m}from"./ComposedChart-R5Ah94tc.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as r}from"./Area-B1pa21Qk.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BqpmiFMQ.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-DTLU8d0l.js";import"./index-DztpEJVw.js";import"./index--5X5Mk3I.js";import"./RechartsWrapper-dyBN5JRx.js";import"./axisSelectors-yGGsPPjv.js";import"./polarAxisSelectors-RdKZ2bgV.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-Bs_lzA0t.js";import"./index-C7B7t0Od.js";import"./renderedTicksSlice-Co3MEcFE.js";import"./index-CZyOGYEs.js";import"./fillDefinitions-CqjkL4pE.js";import"./CartesianChart-DSi_uy9A.js";import"./chartDataContext-CHkvAPdG.js";import"./CategoricalChart-CDio158j.js";import"./once-Cymp7K-m.js";import"./Layer-Dtyy9AVe.js";import"./dataEntryStyles-DyEfE3cN.js";import"./Label-B0iI_K9M.js";import"./Text-BY3GIKpc.js";import"./ZIndexLayer-Dlp8wsDm.js";import"./ActivePoints-DUK2x3RV.js";import"./Dot-CoIVM5hI.js";import"./types-RFBL23gm.js";import"./Symbols-Mud6qKah.js";import"./symbol-BqeRe12x.js";import"./path-BBMZd4YL.js";import"./activeStyles-DWNI9Wv_.js";import"./useAnimationId-CZHFF4Hh.js";import"./SetGraphicalItem-DtPRIfzU.js";import"./useIsDotOffScreen-CCbktMb1.js";import"./ActiveShapeUtils-Bn67IvqX.js";import"./Curve-CToKVh8o.js";import"./step-Bd-yfElB.js";import"./useEffectiveDataKey-k9gzKMYx.js";const et={title:"Examples/cartesian/Area/With Fill Pattern"},[s,i]=[600,300],e={render:()=>t.createElement(p,{width:"100%",height:i},t.createElement(m,{width:s,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},t.createElement("defs",null,t.createElement("pattern",{id:"left",width:"12",height:"4",patternUnits:"userSpaceOnUse"},t.createElement("rect",{width:"4",height:"4",fill:"#8884d8"})),t.createElement("pattern",{id:"right",width:"8",height:"4",patternUnits:"userSpaceOnUse",patternTransform:"rotate(45)"},t.createElement("rect",{width:"4",height:"4",fill:"#82ca9d"}))),t.createElement(r,{type:"monotone",dataKey:"x",stroke:"#8884d8",fillOpacity:1,fill:"url(#left)"}),t.createElement(r,{type:"monotone",dataKey:"y",stroke:"#82ca9d",fillOpacity:1,fill:"url(#right)"})))},rt=["FillPattern"];var o,a,n;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
