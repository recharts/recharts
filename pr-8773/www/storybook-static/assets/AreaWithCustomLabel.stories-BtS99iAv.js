import{R as r}from"./iframe-CoXXScKc.js";import{R as c}from"./zIndexSlice-Cd71rQ2A.js";import{C as d}from"./ComposedChart-CH_9K9PW.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-Cxs0pNVx.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-mMlTeIs7.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-BjNPb5fh.js";import"./index-Dzpv6kHT.js";import"./index-JsvlmvwK.js";import"./RechartsWrapper-CIBBtM6I.js";import"./axisSelectors-JgWzIfOm.js";import"./polarAxisSelectors-Dr0YPOVb.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-DNH_Arg_.js";import"./index-BbsSzQf1.js";import"./renderedTicksSlice-oS_nNS2u.js";import"./index-hX3Sxj26.js";import"./fillDefinitions-D8leVp0s.js";import"./CartesianChart-B0YOR4N4.js";import"./chartDataContext-m1fYpPf4.js";import"./CategoricalChart-VaNJx4HI.js";import"./once-Cymp7K-m.js";import"./Layer-BXlcqCGy.js";import"./dataEntryStyles-C8MRTf1u.js";import"./Label-DuTJgyU1.js";import"./Text-DMeQECjC.js";import"./ZIndexLayer-Cz0ImfHo.js";import"./ActivePoints-CfUr147y.js";import"./Dot-Bqqs89Bf.js";import"./types-b4EMdgGg.js";import"./Symbols-DajlezTa.js";import"./symbol-cSt-55sZ.js";import"./path-BBMZd4YL.js";import"./activeStyles-C__rs36w.js";import"./useAnimationId-DDcXu4E_.js";import"./SetGraphicalItem-DDXzO4PZ.js";import"./useIsDotOffScreen-DzxCZmE6.js";import"./ActiveShapeUtils-By8yW9od.js";import"./Curve-hRu4vViC.js";import"./step-BDuMS7oY.js";import"./useEffectiveDataKey-gc0Q2CfW.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},pt=["CustomizedLabel"];var m,a,p;t.parameters={...t.parameters,docs:{...(m=t.parameters)==null?void 0:m.docs,source:{originalSource:`{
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
}`,...(p=(a=t.parameters)==null?void 0:a.docs)==null?void 0:p.source}}};export{t as CustomizedLabel,pt as __namedExportsOrder,at as default};
