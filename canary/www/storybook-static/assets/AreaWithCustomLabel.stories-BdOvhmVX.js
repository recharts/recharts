import{R as r}from"./iframe-CocPDhRV.js";import{R as c}from"./zIndexSlice-CTWtPMrj.js";import{C as d}from"./ComposedChart-Bn5Y8CL_.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-DZyfZaZX.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-1uXrS6-a.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-A9wJ7wKk.js";import"./index-CUPPTFrk.js";import"./index-_TuFAVUo.js";import"./RechartsWrapper-Dv1VfJqu.js";import"./axisSelectors-ukH921Af.js";import"./viewport-Ck7mhuvb.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-L2x6_Pra.js";import"./index-CC313Eci.js";import"./renderedTicksSlice-BiLwU9cf.js";import"./index-BSJrL8lI.js";import"./fillDefinitions-dhgs_pBV.js";import"./CartesianChart-DdtEYs0f.js";import"./chartDataContext-CppsAYpw.js";import"./CategoricalChart-ebC7-OKb.js";import"./once-Cymp7K-m.js";import"./Layer-DidPKJ0b.js";import"./dataEntryStyles-DqI9p5bV.js";import"./Label-CCE1kSlf.js";import"./Text-DoaIf7vv.js";import"./ZIndexLayer-CeEGVNNl.js";import"./ActivePoints-BATfdKV7.js";import"./Dot-CziHc4Bt.js";import"./types-CjZZ-sAz.js";import"./Symbols-DHU-BpkM.js";import"./symbol-Bk7BpuwY.js";import"./path-BBMZd4YL.js";import"./activeStyles-CnGjfdnZ.js";import"./useAnimationId-BvzP2p5N.js";import"./SetGraphicalItem-Bb45b0k6.js";import"./useIsDotOffScreen-C9BBT2Kr.js";import"./zoomAnimationRegistry-PyuO3N-a.js";import"./ActiveShapeUtils-DyREu9gi.js";import"./Curve-CQuoN38e.js";import"./step-BereEEdC.js";import"./useEffectiveDataKey-CMg-fH27.js";const pt={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},st=["CustomizedLabel"];var m,a,p;t.parameters={...t.parameters,docs:{...(m=t.parameters)==null?void 0:m.docs,source:{originalSource:`{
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
