import{R as r}from"./iframe-BOgrKW5Q.js";import{R as c}from"./zIndexSlice-N-oPoeNZ.js";import{C as d}from"./ComposedChart-i3LbACFF.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-DbYakIbC.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DVCZnWan.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-CTktEFp1.js";import"./index-XSkX4Yj2.js";import"./index-DKx_APnN.js";import"./RechartsWrapper-CnSFajFd.js";import"./axisSelectors-BFmNbKJY.js";import"./viewport-BgZW9aeI.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-0ltH5LyG.js";import"./index-Cw9OG3lg.js";import"./renderedTicksSlice-BoqtLKAw.js";import"./index-C9EcvdRa.js";import"./fillDefinitions-DT1SChyW.js";import"./CartesianChart-CbboiLLj.js";import"./chartDataContext-bkxFiatM.js";import"./CategoricalChart-J0fhAPcX.js";import"./once-Cymp7K-m.js";import"./Layer-BFpkFV5I.js";import"./dataEntryStyles-C3ahbrUu.js";import"./Label-ZOiKSlo9.js";import"./Text-COKSbBC_.js";import"./ZIndexLayer-DCJsbedZ.js";import"./ActivePoints-B0DhrKPn.js";import"./Dot-DmpNYjZm.js";import"./types-rP7hHPvr.js";import"./Symbols-DMrG4Zj5.js";import"./symbol-qOx40dOA.js";import"./path-BBMZd4YL.js";import"./activeStyles-Dh7LcX-f.js";import"./useAnimationId-CuI9Z06o.js";import"./SetGraphicalItem-B6Ri83-C.js";import"./useIsDotOffScreen-q_ODjY5w.js";import"./zoomAnimationRegistry-DRGGD9rM.js";import"./ActiveShapeUtils-DlEKdpbD.js";import"./Curve-Ds_nUvSD.js";import"./step-CvsdZLjh.js";import"./useEffectiveDataKey-BoBGmrY1.js";const pt={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},st=["CustomizedLabel"];var m,a,p;t.parameters={...t.parameters,docs:{...(m=t.parameters)==null?void 0:m.docs,source:{originalSource:`{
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
