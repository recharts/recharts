import{R as t}from"./iframe-B_nll4Oq.js";import{R as p}from"./zIndexSlice-D8szlU2Q.js";import{C as m}from"./ComposedChart-qqdHvkE_.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as r}from"./Area-BhX362tl.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Dj40K6lZ.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-juQZlVn5.js";import"./index-DqYjmyuI.js";import"./index-C9Hlw0l2.js";import"./RechartsWrapper-GfX8J1HA.js";import"./axisSelectors-BMr9kRGu.js";import"./polarAxisSelectors-CdjT7y4u.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-DEmHmeIX.js";import"./index-DRsBtIKv.js";import"./renderedTicksSlice-Cbt5JpjU.js";import"./index-Cj262hKb.js";import"./fillDefinitions-CQ68mGvj.js";import"./CartesianChart-BOfU25Ri.js";import"./chartDataContext-I6j3dPxk.js";import"./CategoricalChart-3TV28ua7.js";import"./useIsDotOffScreen-BXk49ZRB.js";import"./dataEntryStyles-QQJKEWRD.js";import"./Label-Dq1ARsxx.js";import"./Text-Dq7UNNQE.js";import"./ZIndexLayer-B5MDS8QK.js";import"./Layer-D8ksJXKW.js";import"./ActivePoints-BBl-20_x.js";import"./Dot-D_1YJqZz.js";import"./types-CYRkbHnY.js";import"./Symbols-D4eA6DeH.js";import"./symbol-X4yqBvyP.js";import"./path-BBMZd4YL.js";import"./activeStyles-CwTEgsdT.js";import"./useAnimationId-C3bOMqlO.js";import"./SetGraphicalItem-C8H8PW8R.js";import"./ActiveShapeUtils-QlhTl40R.js";import"./Curve-Dw3-yyaB.js";import"./step-CzOuqI6B.js";import"./useEffectiveDataKey-DOR49qlY.js";const tt={title:"Examples/cartesian/Area/With Fill Pattern"},[s,i]=[600,300],e={render:()=>t.createElement(p,{width:"100%",height:i},t.createElement(m,{width:s,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},t.createElement("defs",null,t.createElement("pattern",{id:"left",width:"12",height:"4",patternUnits:"userSpaceOnUse"},t.createElement("rect",{width:"4",height:"4",fill:"#8884d8"})),t.createElement("pattern",{id:"right",width:"8",height:"4",patternUnits:"userSpaceOnUse",patternTransform:"rotate(45)"},t.createElement("rect",{width:"4",height:"4",fill:"#82ca9d"}))),t.createElement(r,{type:"monotone",dataKey:"x",stroke:"#8884d8",fillOpacity:1,fill:"url(#left)"}),t.createElement(r,{type:"monotone",dataKey:"y",stroke:"#82ca9d",fillOpacity:1,fill:"url(#right)"})))},et=["FillPattern"];var o,a,n;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
