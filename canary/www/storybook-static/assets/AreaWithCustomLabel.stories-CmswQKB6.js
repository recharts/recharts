import{R as r}from"./iframe-NKnUPUei.js";import{R as c}from"./zIndexSlice-CFgbRenr.js";import{C as d}from"./ComposedChart-CEgmjhfI.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-C2FmQg4Z.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-yG2RjKoG.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-D0ITJJb9.js";import"./index-Not4Abyi.js";import"./index-CEwmploh.js";import"./RechartsWrapper-WeGSjJiF.js";import"./axisSelectors-LxwumFks.js";import"./polarAxisSelectors-CRge828i.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DaR7Rb5F.js";import"./index-D_xqp8B4.js";import"./index-SY6KJH1m.js";import"./renderedTicksSlice-E-dgeeDz.js";import"./index-DTp8Topf.js";import"./fillDefinitions-oBmelg2O.js";import"./CartesianChart-NOMh5sqo.js";import"./chartDataContext-BwuLtir5.js";import"./CategoricalChart-BMG1Gq4M.js";import"./getRadiusAndStrokeWidthFromDot-Dr-gv2pD.js";import"./Layer-ByHTmY5Q.js";import"./dataEntryStyles-B8NdqU6F.js";import"./Label-BGsqUgGl.js";import"./Text-D_40tThc.js";import"./ZIndexLayer-Dx5WCXAd.js";import"./ActivePoints-BXyFBEy5.js";import"./Dot-BWhB1Xvb.js";import"./types-DAW8AK5r.js";import"./activeStyles-CHRfBdNS.js";import"./useAnimationId-DKBDZfNH.js";import"./Symbols-q9bCfGpr.js";import"./symbol-CzU7xSv4.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-hmfhjggS.js";import"./ActiveShapeUtils-DUSqC2Kv.js";import"./Curve-Sh99PMRJ.js";import"./step-BDo-kAv5.js";import"./useZoomAwareAnimation-Gw5ZNRN4.js";import"./useEffectiveDataKey-C_nRlWvt.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},pt=["CustomizedLabel"];var m,a,p;t.parameters={...t.parameters,docs:{...(m=t.parameters)==null?void 0:m.docs,source:{originalSource:`{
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
