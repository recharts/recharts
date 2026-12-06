import{R as t}from"./iframe-Rj1JtEmh.js";import{R as p}from"./zIndexSlice-ceCWHOp9.js";import{C as m}from"./ComposedChart-DU2NyNHH.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as r}from"./Area-BeRgZm3-.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DOZkznpS.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-Dnvq8dJX.js";import"./index-DX97U3Aa.js";import"./index-QdHlB42V.js";import"./RechartsWrapper-qkW0YLbB.js";import"./axisSelectors-BtmZ5kQy.js";import"./polarAxisSelectors-DCdckXKh.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-BS9Da6Co.js";import"./index-BxyKiGOh.js";import"./index-CURfV8pF.js";import"./renderedTicksSlice-mhFboIBa.js";import"./index-DHhBJZGE.js";import"./fillDefinitions-DngMCX0i.js";import"./CartesianChart-BVynXdWy.js";import"./chartDataContext-p68pHrIM.js";import"./CategoricalChart-7mMy9zKA.js";import"./getRadiusAndStrokeWidthFromDot-C-OL9Arh.js";import"./Layer-BzsXRM-X.js";import"./dataEntryStyles-CkvOOdG_.js";import"./Label-DbttauHL.js";import"./Text-CPxqMXT_.js";import"./ZIndexLayer-CFoVvSyw.js";import"./ActivePoints-GhmLTZZG.js";import"./Dot-C3KfIWml.js";import"./types-FRrvCNoX.js";import"./activeStyles-DJG13_cb.js";import"./useAnimationId-R-Dec-Xv.js";import"./Symbols-BJMzmucG.js";import"./symbol-Tm5qnoWs.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-CmlCQrHu.js";import"./ActiveShapeUtils-DOKoWIYH.js";import"./Curve-NKaU1si9.js";import"./step-BDcFsEei.js";import"./useZoomAwareAnimation-BdJxTk47.js";import"./useEffectiveDataKey-DOiqxcZY.js";const et={title:"Examples/cartesian/Area/With Fill Pattern"},[s,i]=[600,300],e={render:()=>t.createElement(p,{width:"100%",height:i},t.createElement(m,{width:s,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},t.createElement("defs",null,t.createElement("pattern",{id:"left",width:"12",height:"4",patternUnits:"userSpaceOnUse"},t.createElement("rect",{width:"4",height:"4",fill:"#8884d8"})),t.createElement("pattern",{id:"right",width:"8",height:"4",patternUnits:"userSpaceOnUse",patternTransform:"rotate(45)"},t.createElement("rect",{width:"4",height:"4",fill:"#82ca9d"}))),t.createElement(r,{type:"monotone",dataKey:"x",stroke:"#8884d8",fillOpacity:1,fill:"url(#left)"}),t.createElement(r,{type:"monotone",dataKey:"y",stroke:"#82ca9d",fillOpacity:1,fill:"url(#right)"})))},rt=["FillPattern"];var o,a,n;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
