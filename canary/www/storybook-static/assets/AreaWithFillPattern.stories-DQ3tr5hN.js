import{R as t}from"./iframe-B_rbGq3-.js";import{R as p}from"./zIndexSlice-DQ7pVdRR.js";import{C as m}from"./ComposedChart-Co3GAvkI.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as r}from"./Area-DoVAgzlc.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Bcmz-gMC.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-Dt29j-0S.js";import"./index-Cyst5W9O.js";import"./index-DewLIGi5.js";import"./RechartsWrapper-CoC42r7C.js";import"./axisSelectors-DftMuDbh.js";import"./viewport-CGWN-1g_.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-6TS4DFW2.js";import"./index-4ccL3uxv.js";import"./renderedTicksSlice-Ct7Yi_2k.js";import"./index-Dkjdih4y.js";import"./fillDefinitions-NXzVAMYj.js";import"./CartesianChart-DB7qV3_1.js";import"./chartDataContext-CdoLWt57.js";import"./CategoricalChart-D71g1yVg.js";import"./once-Cymp7K-m.js";import"./Layer-Dze7eeYU.js";import"./dataEntryStyles-DgJGgeyD.js";import"./Label-D8M7JZUc.js";import"./Text-D1yI8Muj.js";import"./ZIndexLayer-Cj92Vshx.js";import"./ActivePoints-eGDUy7Iu.js";import"./Dot-Kdhbz0A1.js";import"./types-D6OpPsGY.js";import"./Symbols-CQWSMuQ8.js";import"./symbol-Ds1XFfjv.js";import"./path-BBMZd4YL.js";import"./activeStyles-CQ84n4Xu.js";import"./useAnimationId-Dk6wJ2gI.js";import"./SetGraphicalItem-D7wzO_R7.js";import"./useIsDotOffScreen-BPwrNo6g.js";import"./zoomAnimationRegistry-CCAWZE6T.js";import"./ActiveShapeUtils-3GiNVE48.js";import"./Curve-BR5ow9bP.js";import"./step-Dq_NXhm0.js";import"./useEffectiveDataKey-CdxDd6Ql.js";const rt={title:"Examples/cartesian/Area/With Fill Pattern"},[s,i]=[600,300],e={render:()=>t.createElement(p,{width:"100%",height:i},t.createElement(m,{width:s,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},t.createElement("defs",null,t.createElement("pattern",{id:"left",width:"12",height:"4",patternUnits:"userSpaceOnUse"},t.createElement("rect",{width:"4",height:"4",fill:"#8884d8"})),t.createElement("pattern",{id:"right",width:"8",height:"4",patternUnits:"userSpaceOnUse",patternTransform:"rotate(45)"},t.createElement("rect",{width:"4",height:"4",fill:"#82ca9d"}))),t.createElement(r,{type:"monotone",dataKey:"x",stroke:"#8884d8",fillOpacity:1,fill:"url(#left)"}),t.createElement(r,{type:"monotone",dataKey:"y",stroke:"#82ca9d",fillOpacity:1,fill:"url(#right)"})))},it=["FillPattern"];var o,a,n;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
