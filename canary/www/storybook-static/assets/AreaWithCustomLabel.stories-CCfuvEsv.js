import{R as r}from"./iframe-B_rbGq3-.js";import{R as c}from"./zIndexSlice-DQ7pVdRR.js";import{C as d}from"./ComposedChart-Co3GAvkI.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-DoVAgzlc.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Bcmz-gMC.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-Dt29j-0S.js";import"./index-Cyst5W9O.js";import"./index-DewLIGi5.js";import"./RechartsWrapper-CoC42r7C.js";import"./axisSelectors-DftMuDbh.js";import"./viewport-CGWN-1g_.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-6TS4DFW2.js";import"./index-4ccL3uxv.js";import"./renderedTicksSlice-Ct7Yi_2k.js";import"./index-Dkjdih4y.js";import"./fillDefinitions-NXzVAMYj.js";import"./CartesianChart-DB7qV3_1.js";import"./chartDataContext-CdoLWt57.js";import"./CategoricalChart-D71g1yVg.js";import"./once-Cymp7K-m.js";import"./Layer-Dze7eeYU.js";import"./dataEntryStyles-DgJGgeyD.js";import"./Label-D8M7JZUc.js";import"./Text-D1yI8Muj.js";import"./ZIndexLayer-Cj92Vshx.js";import"./ActivePoints-eGDUy7Iu.js";import"./Dot-Kdhbz0A1.js";import"./types-D6OpPsGY.js";import"./Symbols-CQWSMuQ8.js";import"./symbol-Ds1XFfjv.js";import"./path-BBMZd4YL.js";import"./activeStyles-CQ84n4Xu.js";import"./useAnimationId-Dk6wJ2gI.js";import"./SetGraphicalItem-D7wzO_R7.js";import"./useIsDotOffScreen-BPwrNo6g.js";import"./zoomAnimationRegistry-CCAWZE6T.js";import"./ActiveShapeUtils-3GiNVE48.js";import"./Curve-BR5ow9bP.js";import"./step-Dq_NXhm0.js";import"./useEffectiveDataKey-CdxDd6Ql.js";const pt={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},st=["CustomizedLabel"];var m,a,p;t.parameters={...t.parameters,docs:{...(m=t.parameters)==null?void 0:m.docs,source:{originalSource:`{
  render: () => {
    return <ResponsiveContainer width="100%" height={surfaceHeight}>
        <ComposedChart width={surfaceWidth} height={surfaceHeight} margin={{
        top: 20,
        right: 20,
        bottom: 20,
        left: 20
      }} data={coordinateWithValueData}>
          <Area dataKey="y" isAnimationActive={false} label={renderLabel} />
        </ComposedChart>
      </ResponsiveContainer>;
  }
}`,...(p=(a=t.parameters)==null?void 0:a.docs)==null?void 0:p.source}}};export{t as CustomizedLabel,st as __namedExportsOrder,pt as default};
