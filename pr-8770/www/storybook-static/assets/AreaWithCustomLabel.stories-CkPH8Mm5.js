import{R as r}from"./iframe-DlWB1v4k.js";import{R as c}from"./zIndexSlice-BRW5onMq.js";import{C as d}from"./ComposedChart-DztJoRav.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-v-dyk0O4.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DQqGtGbV.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-C_mv3BIc.js";import"./index-BY59mnn_.js";import"./index-OojxuZAt.js";import"./RechartsWrapper-BcQ5RZhY.js";import"./axisSelectors-BuGm_Gcs.js";import"./polarAxisSelectors-Bdt5c_Fz.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BJ-bgUEk.js";import"./index-BeFf8sxG.js";import"./renderedTicksSlice-CAZggi0K.js";import"./index-BHienPro.js";import"./fillDefinitions-C9GNyTIe.js";import"./CartesianChart-Dw8ax5lo.js";import"./chartDataContext-DosgYC3P.js";import"./CategoricalChart-yQszKfhx.js";import"./once-Cymp7K-m.js";import"./Layer-Dpv8k6Uw.js";import"./dataEntryStyles-CFE5M_iT.js";import"./Label-BEUUbKBP.js";import"./Text-DStVJ364.js";import"./ZIndexLayer-BJwYy5bj.js";import"./ActivePoints-D89up-O2.js";import"./Dot-B9nIFCv7.js";import"./types-O4HgPabc.js";import"./Symbols-ChLBD17Z.js";import"./symbol-pmpC0Uy8.js";import"./path-BBMZd4YL.js";import"./activeStyles-CP861KzQ.js";import"./useAnimationId-B9fIukM1.js";import"./SetGraphicalItem-BCBs6IJg.js";import"./useIsDotOffScreen-Ku8qrP_L.js";import"./ActiveShapeUtils-Bjr47VyY.js";import"./Curve-CJ9tktdp.js";import"./step-BlyAd3VL.js";import"./useEffectiveDataKey-BdOr0LIr.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},pt=["CustomizedLabel"];var m,a,p;t.parameters={...t.parameters,docs:{...(m=t.parameters)==null?void 0:m.docs,source:{originalSource:`{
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
