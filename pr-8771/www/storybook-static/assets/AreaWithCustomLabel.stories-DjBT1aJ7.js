import{R as r}from"./iframe-CdmKVKup.js";import{R as c}from"./zIndexSlice-DLK93bH5.js";import{C as d}from"./ComposedChart-DaTvQ1KI.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-Dkls_3Oa.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-C7UQS-1N.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-C_P_-xdl.js";import"./index-CRTyiZso.js";import"./index-9s2VUEJp.js";import"./RechartsWrapper-BEqP90hR.js";import"./axisSelectors-yB8PtqwF.js";import"./polarAxisSelectors-Cj8iqi9S.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BlxxfzDd.js";import"./index-BjbBbt99.js";import"./renderedTicksSlice-CipqmnIo.js";import"./index-DZwvze5b.js";import"./fillDefinitions-BsL3Auiy.js";import"./CartesianChart-BHmVoZli.js";import"./chartDataContext-DKZK1zbk.js";import"./CategoricalChart-BZA1y9vt.js";import"./zoomAnimationRegistry-CMcA6lnY.js";import"./useIsDotOffScreen-DWyYLhkt.js";import"./dataEntryStyles-CZVUVQtw.js";import"./Label-DI0eTTYm.js";import"./Text-D5yoEbKw.js";import"./ZIndexLayer-XEloFh4Z.js";import"./Layer-C84dHiFW.js";import"./ActivePoints-TOxDt25C.js";import"./Dot-Bt9LGwYr.js";import"./types-DZtz1KCU.js";import"./Symbols-BgcAJti4.js";import"./symbol-D1uDLqx8.js";import"./path-BBMZd4YL.js";import"./activeStyles-BpffViCp.js";import"./useAnimationId-DP4tYfQD.js";import"./SetGraphicalItem-BnG5bG0g.js";import"./ActiveShapeUtils-CbZrbTzA.js";import"./Curve-DBhkkVTP.js";import"./step-CMoEx6fJ.js";import"./useEffectiveDataKey-bHgcV8N-.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},pt=["CustomizedLabel"];var m,a,p;t.parameters={...t.parameters,docs:{...(m=t.parameters)==null?void 0:m.docs,source:{originalSource:`{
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
