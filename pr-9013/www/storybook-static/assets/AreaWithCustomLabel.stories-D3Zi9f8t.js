import{R as r}from"./iframe-wyeCW37-.js";import{R as c}from"./zIndexSlice-Cy_hmm_g.js";import{C as d}from"./ComposedChart-NdIeoYlA.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-BG0IgU31.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DL_EkvYk.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-BtR1lWhE.js";import"./index-BeBZtTbz.js";import"./index-DqcukBAV.js";import"./RechartsWrapper-Bui2_24A.js";import"./axisSelectors-DjFwaGto.js";import"./viewport-CayyG03-.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-FiB27ht_.js";import"./index-CNX64Nzp.js";import"./renderedTicksSlice-bZ132K_A.js";import"./index-0bgKAvgt.js";import"./fillDefinitions-B-vL0c32.js";import"./CartesianChart-BAX7ZQD9.js";import"./chartDataContext-F6EGdVaq.js";import"./CategoricalChart-B4oMoKcL.js";import"./once-Cymp7K-m.js";import"./Layer-Cl0xt6wk.js";import"./dataEntryStyles-CpXOlxtx.js";import"./Label-DthcoK8y.js";import"./Text-Ch2CeeJ-.js";import"./ZIndexLayer-DOszyqQ5.js";import"./ActivePoints-Dc9hF1oV.js";import"./Dot-CQ_2bOzH.js";import"./types-BhX68EiU.js";import"./Symbols-RnRHEGpR.js";import"./symbol-BRgGqg6j.js";import"./path-BBMZd4YL.js";import"./activeStyles-DcfukKw3.js";import"./useAnimationId-BUP979hT.js";import"./SetGraphicalItem-jt_aafCP.js";import"./useIsDotOffScreen-DHNPJSRw.js";import"./zoomAnimationRegistry-BcpR06QC.js";import"./ActiveShapeUtils-CxAChotH.js";import"./Curve-CXlc44lv.js";import"./step-BqlNI7gv.js";import"./useEffectiveDataKey-BKYWJRUs.js";const pt={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},st=["CustomizedLabel"];var m,a,p;t.parameters={...t.parameters,docs:{...(m=t.parameters)==null?void 0:m.docs,source:{originalSource:`{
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
