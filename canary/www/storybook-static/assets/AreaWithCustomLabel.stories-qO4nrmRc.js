import{R as r}from"./iframe-CVQ9eNqF.js";import{R as c}from"./zIndexSlice-DSqj9G_1.js";import{C as d}from"./ComposedChart-CXEtKfug.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-lwgW6LLZ.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-m0dFQ-Jg.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-D4P5sVck.js";import"./index-u_FAiMHJ.js";import"./index-CVRp6iGI.js";import"./RechartsWrapper-Kw_HxguG.js";import"./axisSelectors-DEShhqrd.js";import"./viewport-CLAz-p7X.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-DejrbJZI.js";import"./index-Cgz4q_KN.js";import"./renderedTicksSlice-B9uP2AGR.js";import"./index--WlNkyyn.js";import"./fillDefinitions-DHAcs43A.js";import"./CartesianChart-CBH5RD6w.js";import"./chartDataContext-apoSiHOY.js";import"./CategoricalChart-bksRM-dT.js";import"./once-Cymp7K-m.js";import"./Layer-DRGGMU5M.js";import"./dataEntryStyles-C65CH74q.js";import"./Label-Y_aN1eMW.js";import"./Text-Dj-idpOS.js";import"./ZIndexLayer-BpXyru2J.js";import"./ActivePoints-BSDHrcgJ.js";import"./Dot-D73dhZhF.js";import"./types-CjJoEMRK.js";import"./Symbols-D8pDp4Yt.js";import"./symbol-BuwMa2U2.js";import"./path-BBMZd4YL.js";import"./activeStyles-D3znnRTx.js";import"./useAnimationId-EJzR5yif.js";import"./SetGraphicalItem-DG-TPVMb.js";import"./useIsDotOffScreen-C45ifKhl.js";import"./zoomAnimationRegistry-kln_kgbv.js";import"./ActiveShapeUtils-CS6tiI2R.js";import"./Curve-D3Ym5piR.js";import"./step-DSRgrht1.js";import"./useEffectiveDataKey-C9nsfAbf.js";const pt={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},st=["CustomizedLabel"];var m,a,p;t.parameters={...t.parameters,docs:{...(m=t.parameters)==null?void 0:m.docs,source:{originalSource:`{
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
