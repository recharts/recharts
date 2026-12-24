import{R as t}from"./iframe-DuGtMXo8.js";import{R as p}from"./zIndexSlice-7YlMwvJ_.js";import{C as m}from"./ComposedChart-Dl8Aculc.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as r}from"./Area-CQZAt0Sv.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Bc9ZY2UG.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-27tDgvDs.js";import"./index-DRPugDud.js";import"./index-D0pVnLPm.js";import"./RechartsWrapper-BJBUEv6C.js";import"./axisSelectors-EvKyCabM.js";import"./polarAxisSelectors-_2f1joXy.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-DLeuxAqO.js";import"./index-Bo72gMnF.js";import"./renderedTicksSlice-CY4mB3sa.js";import"./index-Dl9HgCjp.js";import"./fillDefinitions-BQ5RDFc9.js";import"./CartesianChart-CwuBP1_E.js";import"./chartDataContext-COiWtvxX.js";import"./CategoricalChart-D_2iADmF.js";import"./useIsDotOffScreen-LoAIFQGy.js";import"./dataEntryStyles-i_TLo9ST.js";import"./Label-DFYFvgCA.js";import"./Text-Cx-gqgg0.js";import"./ZIndexLayer-D_u4lgi8.js";import"./Layer-Bc4rQnea.js";import"./ActivePoints-D7H6U2N7.js";import"./Dot-BuHKRqKT.js";import"./types-B2WQ77Fl.js";import"./Symbols-DcQq37iA.js";import"./symbol-E3fprlUo.js";import"./path-BBMZd4YL.js";import"./activeStyles-BhY1i0AX.js";import"./useAnimationId-lnGfYU21.js";import"./SetGraphicalItem-8nGItig0.js";import"./ActiveShapeUtils-lB23GbPH.js";import"./Curve-BRfEAaRI.js";import"./step-ByUCruET.js";import"./useEffectiveDataKey-DUbqpPFJ.js";const tt={title:"Examples/cartesian/Area/With Fill Pattern"},[s,i]=[600,300],e={render:()=>t.createElement(p,{width:"100%",height:i},t.createElement(m,{width:s,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},t.createElement("defs",null,t.createElement("pattern",{id:"left",width:"12",height:"4",patternUnits:"userSpaceOnUse"},t.createElement("rect",{width:"4",height:"4",fill:"#8884d8"})),t.createElement("pattern",{id:"right",width:"8",height:"4",patternUnits:"userSpaceOnUse",patternTransform:"rotate(45)"},t.createElement("rect",{width:"4",height:"4",fill:"#82ca9d"}))),t.createElement(r,{type:"monotone",dataKey:"x",stroke:"#8884d8",fillOpacity:1,fill:"url(#left)"}),t.createElement(r,{type:"monotone",dataKey:"y",stroke:"#82ca9d",fillOpacity:1,fill:"url(#right)"})))},et=["FillPattern"];var o,a,n;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
