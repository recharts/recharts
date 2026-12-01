import{R as t}from"./iframe-_edrTKo7.js";import{R as p}from"./zIndexSlice-CY3VzQSB.js";import{C as m}from"./ComposedChart-YTq9XGV_.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as r}from"./Area-DGCRz3Mx.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-D5wU5R1X.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-DG8fPjoI.js";import"./index-CzOP-yrG.js";import"./index-SVtwDsGa.js";import"./RechartsWrapper-CWOoipnq.js";import"./axisSelectors-hL14Rc6a.js";import"./polarAxisSelectors-DX0nC5Da.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-CUcZ0OFm.js";import"./index-BiI984_a.js";import"./index-BSkVJan1.js";import"./renderedTicksSlice-Bgkkj0Eo.js";import"./index-DH32WBOU.js";import"./fillDefinitions-CqZrwjM2.js";import"./CartesianChart-BhARzeBg.js";import"./chartDataContext-DkP3BqKL.js";import"./CategoricalChart-V8psX928.js";import"./getRadiusAndStrokeWidthFromDot-Bfcsa0tj.js";import"./Layer-DjLdTxe5.js";import"./dataEntryStyles-Bdzhhwkz.js";import"./Label-C3gg6IX0.js";import"./Text-BVXPpqb-.js";import"./ZIndexLayer-DrZ_hTPq.js";import"./ActivePoints-R3dw3pQw.js";import"./Dot-DwvdcTfe.js";import"./types-CmeI-AS8.js";import"./activeStyles-gBpV9a92.js";import"./useAnimationId-BKW7o6wV.js";import"./Symbols-C0J6xNmi.js";import"./symbol-D2i6Ibgb.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-DwS6UZko.js";import"./ActiveShapeUtils-BkFKfXEe.js";import"./Curve-B9ZkGiZ2.js";import"./step-F0oGY-UO.js";import"./useEffectiveDataKey-AoLjMwr0.js";const tt={title:"Examples/cartesian/Area/With Fill Pattern"},[s,i]=[600,300],e={render:()=>t.createElement(p,{width:"100%",height:i},t.createElement(m,{width:s,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},t.createElement("defs",null,t.createElement("pattern",{id:"left",width:"12",height:"4",patternUnits:"userSpaceOnUse"},t.createElement("rect",{width:"4",height:"4",fill:"#8884d8"})),t.createElement("pattern",{id:"right",width:"8",height:"4",patternUnits:"userSpaceOnUse",patternTransform:"rotate(45)"},t.createElement("rect",{width:"4",height:"4",fill:"#82ca9d"}))),t.createElement(r,{type:"monotone",dataKey:"x",stroke:"#8884d8",fillOpacity:1,fill:"url(#left)"}),t.createElement(r,{type:"monotone",dataKey:"y",stroke:"#82ca9d",fillOpacity:1,fill:"url(#right)"})))},et=["FillPattern"];var o,a,n;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
