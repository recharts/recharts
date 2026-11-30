import{R as t}from"./iframe-DNdzrKhj.js";import{R as p}from"./zIndexSlice-CNA4Gl1E.js";import{C as m}from"./ComposedChart-DnedOfaS.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as r}from"./Area-BrNMsDfb.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-ZBCpq4pS.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-CccEhPY9.js";import"./index-CtmSW5oF.js";import"./index-Dl4SQqYe.js";import"./RechartsWrapper-DPwkkq3y.js";import"./axisSelectors-CPFKrqYT.js";import"./polarAxisSelectors-yECe7OPR.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DJ6oKgXZ.js";import"./index-Bi7ONOiL.js";import"./index-u37dUSfL.js";import"./renderedTicksSlice-DBDvl52h.js";import"./index-m3GXB2ul.js";import"./fillDefinitions-Bn21y1w3.js";import"./CartesianChart-Cvnw6_Vf.js";import"./chartDataContext-DWQWeNzh.js";import"./CategoricalChart-ocXCtci7.js";import"./getRadiusAndStrokeWidthFromDot-JlvH6XA_.js";import"./Layer-ByTosTyH.js";import"./dataEntryStyles-CaNaJw-k.js";import"./Label-DuS4YMnA.js";import"./Text-DJP2phQE.js";import"./ZIndexLayer-Bbmz5G9-.js";import"./ActivePoints-DqtK8ntG.js";import"./Dot-Dez7eKFb.js";import"./types-BMsdP9lx.js";import"./activeStyles-7CchiulH.js";import"./useAnimationId-5T8XxMA-.js";import"./Symbols-CXaQTq_Q.js";import"./symbol-BXn1GNAo.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-C1Tm2U8t.js";import"./ActiveShapeUtils-DQTSFVxb.js";import"./Curve-D4u3Dzo2.js";import"./step-yYlK3nU1.js";import"./useEffectiveDataKey-BldcjAv0.js";const tt={title:"Examples/cartesian/Area/With Fill Pattern"},[s,i]=[600,300],e={render:()=>t.createElement(p,{width:"100%",height:i},t.createElement(m,{width:s,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},t.createElement("defs",null,t.createElement("pattern",{id:"left",width:"12",height:"4",patternUnits:"userSpaceOnUse"},t.createElement("rect",{width:"4",height:"4",fill:"#8884d8"})),t.createElement("pattern",{id:"right",width:"8",height:"4",patternUnits:"userSpaceOnUse",patternTransform:"rotate(45)"},t.createElement("rect",{width:"4",height:"4",fill:"#82ca9d"}))),t.createElement(r,{type:"monotone",dataKey:"x",stroke:"#8884d8",fillOpacity:1,fill:"url(#left)"}),t.createElement(r,{type:"monotone",dataKey:"y",stroke:"#82ca9d",fillOpacity:1,fill:"url(#right)"})))},et=["FillPattern"];var o,a,n;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
