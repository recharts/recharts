import{R as t}from"./iframe-P8ovW-_7.js";import{R as p}from"./zIndexSlice-mKppo-OL.js";import{C as m}from"./ComposedChart-DNROcSsp.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as r}from"./Area-Ubgpu_Vu.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Dkz5wpj6.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-DR4kJMNV.js";import"./index-CodwTNbe.js";import"./index-x7ax77-B.js";import"./RechartsWrapper-DUP1gual.js";import"./axisSelectors-C0BNGVLs.js";import"./polarAxisSelectors-BoWy9YW3.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-Ch9uENXO.js";import"./index-CN0znjB6.js";import"./renderedTicksSlice-D4rKNl5g.js";import"./index-B3VeuVSS.js";import"./fillDefinitions-v8udK-mX.js";import"./CartesianChart-DLAVGbek.js";import"./chartDataContext-CAAsOZyQ.js";import"./CategoricalChart-Dou6nFdI.js";import"./getMaxDotSize-DF8W743d.js";import"./dataEntryStyles-fSTlXJHJ.js";import"./Label-efrstdxO.js";import"./Text-D_PTffIw.js";import"./ZIndexLayer-Cr0fNRdm.js";import"./Layer-BKBohMe5.js";import"./ActivePoints-BLc4ot4W.js";import"./Dot-DxiZ0UXu.js";import"./types-ChVOpep4.js";import"./Symbols-9xSJn1_v.js";import"./symbol-Ckrif7dd.js";import"./path-BBMZd4YL.js";import"./activeStyles-Btme3yUx.js";import"./useAnimationId-D0XDwsB0.js";import"./SetGraphicalItem-BmHnZ3PX.js";import"./ActiveShapeUtils-bWKfjmYB.js";import"./Curve-BU6FQ8vc.js";import"./step-CmGqtx4F.js";import"./useEffectiveDataKey-B6Y2-BiT.js";const tt={title:"Examples/cartesian/Area/With Fill Pattern"},[s,i]=[600,300],e={render:()=>t.createElement(p,{width:"100%",height:i},t.createElement(m,{width:s,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},t.createElement("defs",null,t.createElement("pattern",{id:"left",width:"12",height:"4",patternUnits:"userSpaceOnUse"},t.createElement("rect",{width:"4",height:"4",fill:"#8884d8"})),t.createElement("pattern",{id:"right",width:"8",height:"4",patternUnits:"userSpaceOnUse",patternTransform:"rotate(45)"},t.createElement("rect",{width:"4",height:"4",fill:"#82ca9d"}))),t.createElement(r,{type:"monotone",dataKey:"x",stroke:"#8884d8",fillOpacity:1,fill:"url(#left)"}),t.createElement(r,{type:"monotone",dataKey:"y",stroke:"#82ca9d",fillOpacity:1,fill:"url(#right)"})))},et=["FillPattern"];var o,a,n;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
