import{R as r}from"./iframe-BqLR4U_p.js";import{R as c}from"./zIndexSlice-C4CTaLXg.js";import{C as d}from"./ComposedChart-BkzFgYt7.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-DQSXbnls.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BFJX902I.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-Bq63FkI7.js";import"./index-B26JWaXE.js";import"./index-UUzx3xSb.js";import"./RechartsWrapper-CaeK40gh.js";import"./axisSelectors-k-N9Zcph.js";import"./polarAxisSelectors-B9o8N87k.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CIsSf-Hu.js";import"./index-BC075J-c.js";import"./renderedTicksSlice-BLkPvmB6.js";import"./index-5ip78uHL.js";import"./fillDefinitions-Dq1jfu72.js";import"./CartesianChart-wpXhVics.js";import"./chartDataContext-BqprnO6W.js";import"./CategoricalChart-BwHwH-9l.js";import"./getMaxDotSize-BWDe5XWM.js";import"./dataEntryStyles-DljlOK2K.js";import"./Label-CKacyjmh.js";import"./Text-Cm8AZvF6.js";import"./ZIndexLayer-9HLtqZsX.js";import"./Layer-CfAtA66u.js";import"./ActivePoints-D4n48oi4.js";import"./Dot-Cb9MxhQY.js";import"./types-BraAduyh.js";import"./Symbols-CUefs_kn.js";import"./symbol-BBYjcViH.js";import"./path-BBMZd4YL.js";import"./activeStyles-BFsiLvkc.js";import"./useAnimationId-Ck64vs8A.js";import"./SetGraphicalItem-DAww3anf.js";import"./ActiveShapeUtils-CKsqTuC1.js";import"./Curve-DfIbKj0Y.js";import"./step-owbv-bTR.js";import"./useEffectiveDataKey-CYvuGQTM.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},mt=["CustomizedLabel"];var a,m,p;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
}`,...(p=(m=t.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};export{t as CustomizedLabel,mt as __namedExportsOrder,at as default};
