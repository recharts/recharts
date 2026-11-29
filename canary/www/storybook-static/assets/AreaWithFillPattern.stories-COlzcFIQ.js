import{R as t}from"./iframe-BthJJtMy.js";import{R as p}from"./zIndexSlice-DuSzC55-.js";import{C as m}from"./ComposedChart-BaCp9hgL.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as r}from"./Area-DynEUgaY.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DDR7hVnD.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-zaIatNPm.js";import"./index-DdQqCLDf.js";import"./index-cBtFJDmf.js";import"./RechartsWrapper-CwtoOEQw.js";import"./axisSelectors-D3Jak8_3.js";import"./polarAxisSelectors-DMaZFOS9.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-BMBwCCuu.js";import"./index-D2WGxqzL.js";import"./index-BJ0i3tu6.js";import"./renderedTicksSlice-_S0M9Blt.js";import"./index-CqRnu5if.js";import"./fillDefinitions-DXNHL-kL.js";import"./CartesianChart-93tj7HfB.js";import"./chartDataContext-EWg6049N.js";import"./CategoricalChart-BzCPgZiD.js";import"./getRadiusAndStrokeWidthFromDot-ByS1twsY.js";import"./Layer-DGSZXcBi.js";import"./dataEntryStyles-CuHjdOvE.js";import"./Label-BB6tQ8QD.js";import"./Text-C0_peqyI.js";import"./ZIndexLayer-DKAOaPHG.js";import"./ActivePoints-Dci9Xp__.js";import"./Dot-BA2qd1v6.js";import"./types-DtoYKPT3.js";import"./activeStyles-zzV9HTJz.js";import"./useAnimationId-DFDtHr-t.js";import"./Symbols-BRI11Y-A.js";import"./symbol-CnjbTwih.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-BS_Qt6oA.js";import"./ActiveShapeUtils-gu2jr2_U.js";import"./Curve-Bzmhi7Cr.js";import"./step-tuVLjIMl.js";import"./useEffectiveDataKey-C1sQD_FN.js";const tt={title:"Examples/cartesian/Area/With Fill Pattern"},[s,i]=[600,300],e={render:()=>t.createElement(p,{width:"100%",height:i},t.createElement(m,{width:s,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},t.createElement("defs",null,t.createElement("pattern",{id:"left",width:"12",height:"4",patternUnits:"userSpaceOnUse"},t.createElement("rect",{width:"4",height:"4",fill:"#8884d8"})),t.createElement("pattern",{id:"right",width:"8",height:"4",patternUnits:"userSpaceOnUse",patternTransform:"rotate(45)"},t.createElement("rect",{width:"4",height:"4",fill:"#82ca9d"}))),t.createElement(r,{type:"monotone",dataKey:"x",stroke:"#8884d8",fillOpacity:1,fill:"url(#left)"}),t.createElement(r,{type:"monotone",dataKey:"y",stroke:"#82ca9d",fillOpacity:1,fill:"url(#right)"})))},et=["FillPattern"];var o,a,n;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
