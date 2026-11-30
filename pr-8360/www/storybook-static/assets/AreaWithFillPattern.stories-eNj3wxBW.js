import{R as t}from"./iframe-GYZAJCjy.js";import{R as p}from"./zIndexSlice-DDeEH65x.js";import{C as m}from"./ComposedChart-Dzgk0B42.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as r}from"./Area-Czhes-Dh.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Da3htUaD.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-CaqhMuK-.js";import"./index-DcFHrK4-.js";import"./index-B5d7QCZw.js";import"./RechartsWrapper-D6F-pKT3.js";import"./axisSelectors-CjIMkMgf.js";import"./polarAxisSelectors-DCuEXnVn.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DzZrch9d.js";import"./index-z_xvl1ou.js";import"./index-BaTDhg2E.js";import"./renderedTicksSlice-D2Ai9ffz.js";import"./index-DMqPkb5S.js";import"./fillDefinitions-DwyPz51y.js";import"./CartesianChart-DEqAeNQg.js";import"./chartDataContext-Do1ABkEB.js";import"./CategoricalChart-C-IKlHWP.js";import"./getRadiusAndStrokeWidthFromDot-x4QCVNb9.js";import"./Layer-CsDDUWYp.js";import"./dataEntryStyles-CsZidin6.js";import"./Label-BAOm-EDk.js";import"./Text-B2wC1jWO.js";import"./ZIndexLayer-wLN2oukr.js";import"./ActivePoints-CC8sfNG-.js";import"./Dot-BmlUX1Vw.js";import"./types-YCGbzonA.js";import"./activeStyles-33gwe_Z5.js";import"./useAnimationId-qa-11czf.js";import"./Symbols-vDOtDcIa.js";import"./symbol-DvcWT2rS.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-BPI2-Sl3.js";import"./ActiveShapeUtils-fJ-BFUfC.js";import"./Curve-CF-e25er.js";import"./step-BrY0Rjuk.js";import"./useEffectiveDataKey-C0aDgsIF.js";const tt={title:"Examples/cartesian/Area/With Fill Pattern"},[s,i]=[600,300],e={render:()=>t.createElement(p,{width:"100%",height:i},t.createElement(m,{width:s,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},t.createElement("defs",null,t.createElement("pattern",{id:"left",width:"12",height:"4",patternUnits:"userSpaceOnUse"},t.createElement("rect",{width:"4",height:"4",fill:"#8884d8"})),t.createElement("pattern",{id:"right",width:"8",height:"4",patternUnits:"userSpaceOnUse",patternTransform:"rotate(45)"},t.createElement("rect",{width:"4",height:"4",fill:"#82ca9d"}))),t.createElement(r,{type:"monotone",dataKey:"x",stroke:"#8884d8",fillOpacity:1,fill:"url(#left)"}),t.createElement(r,{type:"monotone",dataKey:"y",stroke:"#82ca9d",fillOpacity:1,fill:"url(#right)"})))},et=["FillPattern"];var o,a,n;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
