import{R as t}from"./iframe-BnJJ8Iji.js";import{R as p}from"./zIndexSlice-CENcgDr2.js";import{C as m}from"./ComposedChart-FBEFrkYZ.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as r}from"./Area-NZ-HP9we.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CmQedjP_.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm--ASu6Mig.js";import"./index-0wNA3Fk1.js";import"./index-hGn6SgWX.js";import"./RechartsWrapper-BCgihKoP.js";import"./axisSelectors-TfA_qF9l.js";import"./polarAxisSelectors-u7xaUeWH.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-MDHKQOys.js";import"./index-Dyb-_-3c.js";import"./renderedTicksSlice-qft88Z-T.js";import"./index-Cvo1sQvN.js";import"./fillDefinitions-XUPI8Ap7.js";import"./CartesianChart-BwGDQ9UD.js";import"./chartDataContext--KVldys1.js";import"./CategoricalChart-BN4vmX-M.js";import"./getMaxDotSize-7Lr4qrC4.js";import"./dataEntryStyles-Cd7pkLYv.js";import"./Label-Cuj5g3A7.js";import"./Text-VUzLy_Dq.js";import"./ZIndexLayer-BInWz2hr.js";import"./Layer-DZl0RKEY.js";import"./ActivePoints-BJgc9Ydq.js";import"./Dot-DEdjkNSV.js";import"./types-agFF42PZ.js";import"./Symbols-CaHC4tBY.js";import"./symbol-D_7ZXiQn.js";import"./path-BBMZd4YL.js";import"./activeStyles-B7OZnsm3.js";import"./useAnimationId-D40lqvN6.js";import"./SetGraphicalItem-CJMOAJph.js";import"./ActiveShapeUtils-DpDdOZzO.js";import"./Curve-CHeFb_z3.js";import"./step-_6DELxK3.js";import"./useEffectiveDataKey-DwQjcZwW.js";const tt={title:"Examples/cartesian/Area/With Fill Pattern"},[s,i]=[600,300],e={render:()=>t.createElement(p,{width:"100%",height:i},t.createElement(m,{width:s,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},t.createElement("defs",null,t.createElement("pattern",{id:"left",width:"12",height:"4",patternUnits:"userSpaceOnUse"},t.createElement("rect",{width:"4",height:"4",fill:"#8884d8"})),t.createElement("pattern",{id:"right",width:"8",height:"4",patternUnits:"userSpaceOnUse",patternTransform:"rotate(45)"},t.createElement("rect",{width:"4",height:"4",fill:"#82ca9d"}))),t.createElement(r,{type:"monotone",dataKey:"x",stroke:"#8884d8",fillOpacity:1,fill:"url(#left)"}),t.createElement(r,{type:"monotone",dataKey:"y",stroke:"#82ca9d",fillOpacity:1,fill:"url(#right)"})))},et=["FillPattern"];var o,a,n;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
