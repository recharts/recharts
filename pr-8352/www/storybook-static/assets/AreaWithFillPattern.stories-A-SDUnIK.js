import{R as t}from"./iframe-BteyQLLi.js";import{R as p}from"./zIndexSlice-KkKnL4AF.js";import{C as m}from"./ComposedChart-BQLPms4-.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as r}from"./Area-gICPN2Oy.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CbVM120X.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-BC0Iet69.js";import"./index-NV8ISt1_.js";import"./index-CU3k8B4e.js";import"./RechartsWrapper-BCVUJ1Ld.js";import"./axisSelectors-tZD1Fyiq.js";import"./polarAxisSelectors-B3E7nJYn.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-CnlF9MPc.js";import"./index-D9Ez1F5t.js";import"./index-BNQl_BkX.js";import"./renderedTicksSlice-Ct3kA9Qg.js";import"./index-YGGrwK1E.js";import"./fillDefinitions-CIZnlsdk.js";import"./CartesianChart-DYNP8xwX.js";import"./chartDataContext-CSE6SNDv.js";import"./CategoricalChart-DfH_srEx.js";import"./getRadiusAndStrokeWidthFromDot-BaDWOdjl.js";import"./Layer-DXDxu31H.js";import"./dataEntryStyles-BLtxkzVI.js";import"./Label-5uPbcXt-.js";import"./Text-iIQ8Wuz4.js";import"./ZIndexLayer-Bn2Wo9Nw.js";import"./ActivePoints-DaztyPz_.js";import"./Dot-C2HTeGKo.js";import"./types-By-Hwpik.js";import"./activeStyles-wYrn7Ry-.js";import"./useAnimationId-dPNz-GFJ.js";import"./Symbols-B46MYTU-.js";import"./symbol-jJ_GinOz.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-FW-A9RqM.js";import"./ActiveShapeUtils-CH6Io4qj.js";import"./Curve-CowvgeZo.js";import"./step-DUam-rx5.js";import"./useEffectiveDataKey-clWi7gnw.js";const tt={title:"Examples/cartesian/Area/With Fill Pattern"},[s,i]=[600,300],e={render:()=>t.createElement(p,{width:"100%",height:i},t.createElement(m,{width:s,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},t.createElement("defs",null,t.createElement("pattern",{id:"left",width:"12",height:"4",patternUnits:"userSpaceOnUse"},t.createElement("rect",{width:"4",height:"4",fill:"#8884d8"})),t.createElement("pattern",{id:"right",width:"8",height:"4",patternUnits:"userSpaceOnUse",patternTransform:"rotate(45)"},t.createElement("rect",{width:"4",height:"4",fill:"#82ca9d"}))),t.createElement(r,{type:"monotone",dataKey:"x",stroke:"#8884d8",fillOpacity:1,fill:"url(#left)"}),t.createElement(r,{type:"monotone",dataKey:"y",stroke:"#82ca9d",fillOpacity:1,fill:"url(#right)"})))},et=["FillPattern"];var o,a,n;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
