import{R as t}from"./iframe-BEGKlIO_.js";import{R as p}from"./zIndexSlice-BRs4IkVV.js";import{C as m}from"./ComposedChart-DCsjzBIJ.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as r}from"./Area-U1NsHKIU.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BTGYkn_n.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-BEjcD3TO.js";import"./index-DIs7JlZ2.js";import"./index-BvSpe8L0.js";import"./RechartsWrapper-DNGuAdaw.js";import"./axisSelectors-UFlVK4DI.js";import"./polarAxisSelectors-4kSV1V4i.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CSIGRzoE.js";import"./index-PTKrsdJs.js";import"./renderedTicksSlice-B8oYNoSc.js";import"./index-BUOJrhUK.js";import"./fillDefinitions-QaWzbXi4.js";import"./CartesianChart-zpjTkQpD.js";import"./chartDataContext-VsPL56Y4.js";import"./CategoricalChart-BjlcrSl1.js";import"./getRadiusAndStrokeWidthFromDot-DDUTU6hT.js";import"./Layer-ChirSrg-.js";import"./dataEntryStyles-BMvQ898V.js";import"./Label-DFw6j8cP.js";import"./Text-MDDhyRnD.js";import"./ZIndexLayer-CRbkn2pL.js";import"./ActivePoints-Dh9wk6Ln.js";import"./Dot-BCZGfuJW.js";import"./types-BWgV5Wry.js";import"./activeStyles-Dn5-kupk.js";import"./useAnimationId-SA_uEYq1.js";import"./Symbols-AzPmKz60.js";import"./symbol-CXx8TY5v.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-DJYrFsP4.js";import"./ActiveShapeUtils-DfJwJ4E3.js";import"./Curve-CmCi8Ywo.js";import"./step-Cmiw8wbz.js";import"./useEffectiveDataKey-B0joIjHg.js";const tt={title:"Examples/cartesian/Area/With Fill Pattern"},[s,i]=[600,300],e={render:()=>t.createElement(p,{width:"100%",height:i},t.createElement(m,{width:s,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},t.createElement("defs",null,t.createElement("pattern",{id:"left",width:"12",height:"4",patternUnits:"userSpaceOnUse"},t.createElement("rect",{width:"4",height:"4",fill:"#8884d8"})),t.createElement("pattern",{id:"right",width:"8",height:"4",patternUnits:"userSpaceOnUse",patternTransform:"rotate(45)"},t.createElement("rect",{width:"4",height:"4",fill:"#82ca9d"}))),t.createElement(r,{type:"monotone",dataKey:"x",stroke:"#8884d8",fillOpacity:1,fill:"url(#left)"}),t.createElement(r,{type:"monotone",dataKey:"y",stroke:"#82ca9d",fillOpacity:1,fill:"url(#right)"})))},et=["FillPattern"];var o,a,n;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
