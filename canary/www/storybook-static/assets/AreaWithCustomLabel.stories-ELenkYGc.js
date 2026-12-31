import{R as r}from"./iframe-C-bNTJb_.js";import{R as c}from"./zIndexSlice-B3QcMM-U.js";import{C as d}from"./ComposedChart-B_mkuoIp.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-pisIzHF4.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-_JER9_WA.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-BtzSQoGF.js";import"./index-B4EV1eBQ.js";import"./index-CWahilfr.js";import"./RechartsWrapper-ARHBHcMX.js";import"./axisSelectors-BJUo48UY.js";import"./viewport-BX7yO4v7.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-DKi8ZzbQ.js";import"./index-Cu-DplkF.js";import"./renderedTicksSlice-DmfWLdwW.js";import"./index-DKfKR_mK.js";import"./fillDefinitions-C7OkfzwG.js";import"./CartesianChart-DPW9DtNS.js";import"./chartDataContext-BbRnKuSe.js";import"./CategoricalChart-2o0PlwT9.js";import"./once-Cymp7K-m.js";import"./Layer-CmNsdTwn.js";import"./dataEntryStyles-Bd2V1Gwk.js";import"./Label-CxyoatoI.js";import"./Text-Bhx6oVia.js";import"./ZIndexLayer-BjKTEZqH.js";import"./ActivePoints-Db_daaaR.js";import"./Dot-Ck-gL-Xj.js";import"./types-DleaUNwu.js";import"./Symbols-D4jRN0fK.js";import"./symbol-CdmY4t3v.js";import"./path-BBMZd4YL.js";import"./activeStyles-DjnkH62A.js";import"./useAnimationId-DtzLRJfG.js";import"./SetGraphicalItem-BkD9NCQr.js";import"./useIsDotOffScreen-CMutCZFv.js";import"./zoomAnimationRegistry-BMjJaKYb.js";import"./ActiveShapeUtils-BxMoRWqa.js";import"./Curve-wJT71B4a.js";import"./step-D1CgBfuh.js";import"./useEffectiveDataKey-LFJ4Q89H.js";const pt={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},st=["CustomizedLabel"];var m,a,p;t.parameters={...t.parameters,docs:{...(m=t.parameters)==null?void 0:m.docs,source:{originalSource:`{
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
