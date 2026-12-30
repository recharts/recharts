import{R as r}from"./iframe-Cw3eybZn.js";import{R as c}from"./zIndexSlice-BqufBBMC.js";import{C as d}from"./ComposedChart-JxBMNoGw.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-_Rzav89U.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-eD9d_170.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-x5Uhypwh.js";import"./index-CcCCrg1D.js";import"./index-CaPxOSck.js";import"./RechartsWrapper-k9Ug3D7N.js";import"./axisSelectors-CvTRqI8b.js";import"./viewport-C883Fu3Q.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-BDSK_wQe.js";import"./index-Dq9WxAOQ.js";import"./renderedTicksSlice-BD5zssVB.js";import"./index-CWK_WZLH.js";import"./fillDefinitions-DPc3l0F2.js";import"./CartesianChart-Dsxb_vDz.js";import"./chartDataContext-CO4wxn87.js";import"./CategoricalChart-CNIdgEch.js";import"./once-Cymp7K-m.js";import"./Layer-Dw04Jrgs.js";import"./dataEntryStyles-Bv2j5Q8v.js";import"./Label-Gi8qd8Vk.js";import"./Text-FYLtAcn7.js";import"./ZIndexLayer-DfdbYqAs.js";import"./ActivePoints-DXb2Z3pw.js";import"./Dot-ChwgvZNQ.js";import"./types-9uaMAelZ.js";import"./Symbols-B0oPPxr9.js";import"./symbol-CLJ2Wd0A.js";import"./path-BBMZd4YL.js";import"./activeStyles-CoWeZqrH.js";import"./useAnimationId-DVwRepP6.js";import"./SetGraphicalItem-B1zXnIAx.js";import"./useIsDotOffScreen-DfkYo9Kz.js";import"./zoomAnimationRegistry-PlOo1snV.js";import"./ActiveShapeUtils-B38x4-An.js";import"./Curve-BIIQxB4Y.js";import"./step-DzjUA3xx.js";import"./useEffectiveDataKey-CbwlG9FR.js";const pt={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},st=["CustomizedLabel"];var m,a,p;t.parameters={...t.parameters,docs:{...(m=t.parameters)==null?void 0:m.docs,source:{originalSource:`{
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
