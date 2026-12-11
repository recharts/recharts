import{R as t}from"./iframe-DCqZv1mD.js";import{R as p}from"./zIndexSlice-BPWzJXJX.js";import{C as m}from"./ComposedChart-CWbEelkK.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as r}from"./Area-DGcchl_x.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Cw-HJkfr.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-CmZ0AFo5.js";import"./index-reVhAdyc.js";import"./index-BOGTtfKZ.js";import"./RechartsWrapper-BQNZxPYn.js";import"./axisSelectors-DKexpeJ7.js";import"./polarAxisSelectors-CpEVGqXV.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-6R_yrG4V.js";import"./index-zWwYEWBT.js";import"./renderedTicksSlice-BANnQDmg.js";import"./index-CtZMxFN8.js";import"./fillDefinitions-BnjcrpeN.js";import"./CartesianChart-BUH98T-d.js";import"./chartDataContext-BeR8GONO.js";import"./CategoricalChart-DWgdSHRZ.js";import"./getRadiusAndStrokeWidthFromDot-CHg4B1bG.js";import"./Layer-CV1i_0xO.js";import"./dataEntryStyles-B28XA2Pl.js";import"./Label-CxDFKGX8.js";import"./Text-CWx3oqgm.js";import"./ZIndexLayer-Cd5_NVAu.js";import"./ActivePoints-Coymzo1Z.js";import"./Dot-CTVFj-yc.js";import"./types-Co7EsoIu.js";import"./activeStyles-C3Ys_DtN.js";import"./useAnimationId-5g03nuKF.js";import"./Symbols-qf58aiGA.js";import"./symbol-C7834vGa.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-1aEDOQvH.js";import"./ActiveShapeUtils-BUHVyGDh.js";import"./Curve-DZOStwG4.js";import"./step-DYHKVKI8.js";import"./useEffectiveDataKey-Dfbbjg3P.js";const tt={title:"Examples/cartesian/Area/With Fill Pattern"},[s,i]=[600,300],e={render:()=>t.createElement(p,{width:"100%",height:i},t.createElement(m,{width:s,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},t.createElement("defs",null,t.createElement("pattern",{id:"left",width:"12",height:"4",patternUnits:"userSpaceOnUse"},t.createElement("rect",{width:"4",height:"4",fill:"#8884d8"})),t.createElement("pattern",{id:"right",width:"8",height:"4",patternUnits:"userSpaceOnUse",patternTransform:"rotate(45)"},t.createElement("rect",{width:"4",height:"4",fill:"#82ca9d"}))),t.createElement(r,{type:"monotone",dataKey:"x",stroke:"#8884d8",fillOpacity:1,fill:"url(#left)"}),t.createElement(r,{type:"monotone",dataKey:"y",stroke:"#82ca9d",fillOpacity:1,fill:"url(#right)"})))},et=["FillPattern"];var o,a,n;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
