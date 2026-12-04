import{R as t}from"./iframe-_vWdhhdZ.js";import{R as p}from"./zIndexSlice-vISoB9ZV.js";import{C as m}from"./ComposedChart-2muO0P-P.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as r}from"./Area-BIxqWWhg.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DMSFLxT2.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-Du94eVF-.js";import"./index-D92F-wkQ.js";import"./index-Cs4a8RzT.js";import"./RechartsWrapper-BI0sLHyp.js";import"./axisSelectors-CUI3lld9.js";import"./polarAxisSelectors-drBpGFwH.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-UjbocUkm.js";import"./index-FzRPuqlk.js";import"./index-C3tR4S-D.js";import"./renderedTicksSlice-CyYueLvO.js";import"./index-D_xtcR2G.js";import"./fillDefinitions-DUYiNao8.js";import"./CartesianChart-CYXfaR9O.js";import"./chartDataContext-CNASIaEl.js";import"./CategoricalChart-B4Za4N1a.js";import"./getRadiusAndStrokeWidthFromDot-DYemPX_N.js";import"./Layer-DETHE3SN.js";import"./dataEntryStyles-BnNcd44N.js";import"./Label-CHa8f8_1.js";import"./Text-DPHt1UX_.js";import"./ZIndexLayer-DhrYxn8U.js";import"./ActivePoints-D3UE0mDT.js";import"./Dot-CmUF4xz3.js";import"./types-BCLHk2vN.js";import"./activeStyles-Bmls3-gp.js";import"./useAnimationId-Cy6WiX1q.js";import"./Symbols-B2i8O9BB.js";import"./symbol-C4K4dYwS.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-BKYY-V5R.js";import"./ActiveShapeUtils-D6YqI1hu.js";import"./Curve-D6RkvBfz.js";import"./step-AIEaS2vG.js";import"./useZoomAwareAnimation-CMfnXQsI.js";import"./useEffectiveDataKey-BGBhUfOg.js";const et={title:"Examples/cartesian/Area/With Fill Pattern"},[s,i]=[600,300],e={render:()=>t.createElement(p,{width:"100%",height:i},t.createElement(m,{width:s,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},t.createElement("defs",null,t.createElement("pattern",{id:"left",width:"12",height:"4",patternUnits:"userSpaceOnUse"},t.createElement("rect",{width:"4",height:"4",fill:"#8884d8"})),t.createElement("pattern",{id:"right",width:"8",height:"4",patternUnits:"userSpaceOnUse",patternTransform:"rotate(45)"},t.createElement("rect",{width:"4",height:"4",fill:"#82ca9d"}))),t.createElement(r,{type:"monotone",dataKey:"x",stroke:"#8884d8",fillOpacity:1,fill:"url(#left)"}),t.createElement(r,{type:"monotone",dataKey:"y",stroke:"#82ca9d",fillOpacity:1,fill:"url(#right)"})))},rt=["FillPattern"];var o,a,n;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
}`,...(n=(a=e.parameters)==null?void 0:a.docs)==null?void 0:n.source}}};export{e as FillPattern,rt as __namedExportsOrder,et as default};
