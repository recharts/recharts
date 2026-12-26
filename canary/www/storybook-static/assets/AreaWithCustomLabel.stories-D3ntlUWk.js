import{R as r}from"./iframe-DsvcyyBw.js";import{R as c}from"./zIndexSlice-FpOkUw68.js";import{C as d}from"./ComposedChart-DLPGHUk-.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-BO4FgBs0.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BB_-JZAN.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-DeLXUz1m.js";import"./index-Bca37Qjp.js";import"./index-BfAyiPRM.js";import"./RechartsWrapper-BVN4_jmV.js";import"./axisSelectors-Ce8g5UNv.js";import"./polarAxisSelectors-Buuio_Wa.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-Dq7xLa7x.js";import"./index-8Lg4Csmy.js";import"./renderedTicksSlice-SqFkiZZ2.js";import"./index-DiY2t7rz.js";import"./fillDefinitions-9H15nn4R.js";import"./CartesianChart-C2GOsq9K.js";import"./chartDataContext-B5DOBG47.js";import"./CategoricalChart-AgpfXADb.js";import"./once-Cymp7K-m.js";import"./Layer-1Mg9jwii.js";import"./dataEntryStyles-Mnv1HKIz.js";import"./Label-QaGkZbQG.js";import"./Text-BEiYntMs.js";import"./ZIndexLayer-vTWdvZTG.js";import"./ActivePoints-VO6FXViJ.js";import"./Dot-Ca6tpUyQ.js";import"./types-CtVTsEBO.js";import"./Symbols-rmiUvc2i.js";import"./symbol-Cvy-gBw5.js";import"./path-BBMZd4YL.js";import"./activeStyles-BLWZL_4Y.js";import"./useAnimationId-OtjbZFe5.js";import"./SetGraphicalItem-CoxLjr_P.js";import"./useIsDotOffScreen-Cq79YPwI.js";import"./zoomAnimationRegistry-Buca8aZr.js";import"./ActiveShapeUtils-xrTydOH7.js";import"./Curve-DcmMtHPt.js";import"./step-BgXAaQbc.js";import"./useEffectiveDataKey-ByakoVs4.js";const pt={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},st=["CustomizedLabel"];var m,a,p;t.parameters={...t.parameters,docs:{...(m=t.parameters)==null?void 0:m.docs,source:{originalSource:`{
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
