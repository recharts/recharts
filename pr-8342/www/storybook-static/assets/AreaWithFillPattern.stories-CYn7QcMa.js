import{R as t}from"./iframe-DhOEC_qw.js";import{R as p}from"./zIndexSlice-CzLE3Qe9.js";import{C as m}from"./ComposedChart-BppTBg3a.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as r}from"./Area-_GyEEnvh.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-h0ODYirK.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-LSuXxbIj.js";import"./index-Cv71of_I.js";import"./index-BCqwfwVx.js";import"./RechartsWrapper-B-GT3Kv8.js";import"./axisSelectors-qpFC53ZA.js";import"./polarAxisSelectors-58FKv77D.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-CHenngTY.js";import"./index-COKKf_k6.js";import"./index-CO4jyV9L.js";import"./renderedTicksSlice-CkhHIjKk.js";import"./index-DCT0vr9A.js";import"./fillDefinitions-BHHe33OW.js";import"./CartesianChart-Du4vGCFw.js";import"./chartDataContext-BhOs5_ne.js";import"./CategoricalChart-CWTi5mmU.js";import"./getRadiusAndStrokeWidthFromDot-IYzHeFXX.js";import"./Layer-Djz-EMaP.js";import"./dataEntryStyles-DIQT1m5g.js";import"./Label-DEWlbn3W.js";import"./Text-Cq1QuCI3.js";import"./ZIndexLayer-DOI9JIsU.js";import"./ActivePoints-DOb95ZiL.js";import"./Dot-Yt0gEtzo.js";import"./types-C0kFfdZ0.js";import"./activeStyles-Knw5fXj9.js";import"./useAnimationId-By9WiNax.js";import"./Symbols-Bu6LC_GK.js";import"./symbol-CtdI88sD.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-D4wuaFcB.js";import"./ActiveShapeUtils-D0OeAS02.js";import"./Curve-B4gKL_D4.js";import"./step-6-ZrsYxx.js";import"./useEffectiveDataKey-DK5-xzcN.js";const tt={title:"Examples/cartesian/Area/With Fill Pattern"},[s,i]=[600,300],e={render:()=>t.createElement(p,{width:"100%",height:i},t.createElement(m,{width:s,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},t.createElement("defs",null,t.createElement("pattern",{id:"left",width:"12",height:"4",patternUnits:"userSpaceOnUse"},t.createElement("rect",{width:"4",height:"4",fill:"#8884d8"})),t.createElement("pattern",{id:"right",width:"8",height:"4",patternUnits:"userSpaceOnUse",patternTransform:"rotate(45)"},t.createElement("rect",{width:"4",height:"4",fill:"#82ca9d"}))),t.createElement(r,{type:"monotone",dataKey:"x",stroke:"#8884d8",fillOpacity:1,fill:"url(#left)"}),t.createElement(r,{type:"monotone",dataKey:"y",stroke:"#82ca9d",fillOpacity:1,fill:"url(#right)"})))},et=["FillPattern"];var o,a,n;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
