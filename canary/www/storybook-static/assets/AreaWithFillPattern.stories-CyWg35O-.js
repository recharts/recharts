import{R as t}from"./iframe-b3c8XMiK.js";import{R as p}from"./zIndexSlice-DqdzlU5T.js";import{C as m}from"./ComposedChart-CuoVFGDE.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as r}from"./Area-CpZs8VSm.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DyuGKWBj.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-BYJPbco8.js";import"./index-NGkegpS8.js";import"./index-CYp_lvou.js";import"./RechartsWrapper-Cf3noB5M.js";import"./axisSelectors-BRgO3YR_.js";import"./viewport-BqJNacLo.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-CyNuLLO6.js";import"./index-DvrCbR8Y.js";import"./renderedTicksSlice-BvBH3O9d.js";import"./index-Dsl9G0jq.js";import"./fillDefinitions-CZEHbT0u.js";import"./CartesianChart-4MvSQ8El.js";import"./chartDataContext-Cm78dVAo.js";import"./CategoricalChart-C22DGL23.js";import"./once-Cymp7K-m.js";import"./Layer-C3VZPYIO.js";import"./dataEntryStyles-Cqo59t8y.js";import"./Label-3bc6Oc_9.js";import"./Text-DrakllfA.js";import"./ZIndexLayer-cIKW-WSg.js";import"./ActivePoints-DqpUZwx8.js";import"./Dot-CCDALo2-.js";import"./types-B3sod7lZ.js";import"./Symbols-DeX7mcqx.js";import"./symbol-AoOBQK-S.js";import"./path-BBMZd4YL.js";import"./activeStyles-DOIDaLfL.js";import"./useAnimationId-DZEWFIWf.js";import"./SetGraphicalItem-B2HacDrs.js";import"./useIsDotOffScreen-D_ZC534y.js";import"./zoomAnimationRegistry-Jj4-I-0z.js";import"./ActiveShapeUtils-DYTQSw2y.js";import"./Curve-BcRsX9aD.js";import"./step-De5UXAZU.js";import"./useEffectiveDataKey-BPvE9sCH.js";const rt={title:"Examples/cartesian/Area/With Fill Pattern"},[s,i]=[600,300],e={render:()=>t.createElement(p,{width:"100%",height:i},t.createElement(m,{width:s,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},t.createElement("defs",null,t.createElement("pattern",{id:"left",width:"12",height:"4",patternUnits:"userSpaceOnUse"},t.createElement("rect",{width:"4",height:"4",fill:"#8884d8"})),t.createElement("pattern",{id:"right",width:"8",height:"4",patternUnits:"userSpaceOnUse",patternTransform:"rotate(45)"},t.createElement("rect",{width:"4",height:"4",fill:"#82ca9d"}))),t.createElement(r,{type:"monotone",dataKey:"x",stroke:"#8884d8",fillOpacity:1,fill:"url(#left)"}),t.createElement(r,{type:"monotone",dataKey:"y",stroke:"#82ca9d",fillOpacity:1,fill:"url(#right)"})))},it=["FillPattern"];var o,a,n;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
}`,...(n=(a=e.parameters)==null?void 0:a.docs)==null?void 0:n.source}}};export{e as FillPattern,it as __namedExportsOrder,rt as default};
