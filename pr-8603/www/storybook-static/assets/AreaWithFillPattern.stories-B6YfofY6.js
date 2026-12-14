import{R as t}from"./iframe-DffnPN3Y.js";import{R as p}from"./zIndexSlice-CTQkZ4x2.js";import{C as m}from"./ComposedChart-cR0gi9jf.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as r}from"./Area-C_MTjNeG.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DdfH7rS-.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-CZeOgQH8.js";import"./index-BCm3qEyW.js";import"./index-BiZDg734.js";import"./RechartsWrapper-CRmi6z0E.js";import"./axisSelectors-DIwkjS3z.js";import"./polarAxisSelectors-BzMdEak7.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-EOlUdbTj.js";import"./index-DVyYvEbO.js";import"./renderedTicksSlice-62UAK5Aj.js";import"./index-B-X_Xmgq.js";import"./fillDefinitions-CwIxYpIg.js";import"./CartesianChart-C8SZSQlc.js";import"./chartDataContext-ByoFagNN.js";import"./CategoricalChart-D3gIGPw5.js";import"./getRadiusAndStrokeWidthFromDot-BBxGKqX_.js";import"./Layer-BRoSoKk9.js";import"./dataEntryStyles-BU0pUtjF.js";import"./Label-BzxYTUUg.js";import"./Text-Bk10xAvL.js";import"./ZIndexLayer-Bzdo0YUk.js";import"./ActivePoints-D7578Yo6.js";import"./Dot-CX9F2hrN.js";import"./types-DzOVUO01.js";import"./activeStyles-COT7ew1Y.js";import"./useAnimationId-BxQV5ics.js";import"./Symbols-BiSPIcZw.js";import"./symbol-7kuHq0TL.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-CC0g6F2E.js";import"./ActiveShapeUtils-B_mOi1mX.js";import"./Curve-CSo0a3cp.js";import"./step-ppff7pcR.js";import"./useEffectiveDataKey-DdZqu43M.js";const tt={title:"Examples/cartesian/Area/With Fill Pattern"},[s,i]=[600,300],e={render:()=>t.createElement(p,{width:"100%",height:i},t.createElement(m,{width:s,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},t.createElement("defs",null,t.createElement("pattern",{id:"left",width:"12",height:"4",patternUnits:"userSpaceOnUse"},t.createElement("rect",{width:"4",height:"4",fill:"#8884d8"})),t.createElement("pattern",{id:"right",width:"8",height:"4",patternUnits:"userSpaceOnUse",patternTransform:"rotate(45)"},t.createElement("rect",{width:"4",height:"4",fill:"#82ca9d"}))),t.createElement(r,{type:"monotone",dataKey:"x",stroke:"#8884d8",fillOpacity:1,fill:"url(#left)"}),t.createElement(r,{type:"monotone",dataKey:"y",stroke:"#82ca9d",fillOpacity:1,fill:"url(#right)"})))},et=["FillPattern"];var o,a,n;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
