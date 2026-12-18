import{R as t}from"./iframe-CEDAM_OW.js";import{R as p}from"./zIndexSlice-DUvt0908.js";import{C as m}from"./ComposedChart-DHyyxp8e.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as r}from"./Area-B0tpHrlG.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CwrLkfpR.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-D6EPPgnO.js";import"./index-BYUN4rDX.js";import"./index-adxZvUT6.js";import"./RechartsWrapper-Dzo2Y5Fn.js";import"./axisSelectors-pcMUuXJx.js";import"./polarAxisSelectors-CkTTsWR7.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BdLHdyCo.js";import"./index-Dz06u99i.js";import"./renderedTicksSlice-BWblgyTL.js";import"./index-DAXjGHJ9.js";import"./fillDefinitions-8KuVGW6F.js";import"./CartesianChart-DKxQvnux.js";import"./chartDataContext-GKY-aOqG.js";import"./CategoricalChart-CWg98kt3.js";import"./getMaxDotSize-C9uca2IH.js";import"./dataEntryStyles-9HYcITcs.js";import"./Label-CFPndJbr.js";import"./Text-DnvPUf2T.js";import"./ZIndexLayer-DAS3_ORk.js";import"./Layer-DMhnn03c.js";import"./ActivePoints-QYxdIlsy.js";import"./Dot-wDWpRDfn.js";import"./types-eJ8ViW_u.js";import"./Symbols-BTqIZlOH.js";import"./symbol-CVxmN9mb.js";import"./path-BBMZd4YL.js";import"./activeStyles-DcrVcg1A.js";import"./useAnimationId-CX4FsxfV.js";import"./SetGraphicalItem-D9MiaKKb.js";import"./ActiveShapeUtils-D5RrendE.js";import"./Curve-C1To5Do6.js";import"./step-D2Eq9Vf_.js";import"./useEffectiveDataKey-26l42tJg.js";const tt={title:"Examples/cartesian/Area/With Fill Pattern"},[s,i]=[600,300],e={render:()=>t.createElement(p,{width:"100%",height:i},t.createElement(m,{width:s,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},t.createElement("defs",null,t.createElement("pattern",{id:"left",width:"12",height:"4",patternUnits:"userSpaceOnUse"},t.createElement("rect",{width:"4",height:"4",fill:"#8884d8"})),t.createElement("pattern",{id:"right",width:"8",height:"4",patternUnits:"userSpaceOnUse",patternTransform:"rotate(45)"},t.createElement("rect",{width:"4",height:"4",fill:"#82ca9d"}))),t.createElement(r,{type:"monotone",dataKey:"x",stroke:"#8884d8",fillOpacity:1,fill:"url(#left)"}),t.createElement(r,{type:"monotone",dataKey:"y",stroke:"#82ca9d",fillOpacity:1,fill:"url(#right)"})))},et=["FillPattern"];var o,a,n;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
