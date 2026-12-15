import{R as r}from"./iframe-COvHCc2O.js";import{R as c}from"./zIndexSlice-CGwjEtv_.js";import{C as d}from"./ComposedChart-Ci-e5xQ6.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-PGLRZx_S.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-C11nWdAW.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-Ci3mg4j7.js";import"./index-Le_vEhfW.js";import"./index-C9ctbiCR.js";import"./RechartsWrapper-CkxRprPD.js";import"./axisSelectors-DHSFPy4x.js";import"./polarAxisSelectors-CDUO1IaN.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BAl1ieAH.js";import"./index-CgHmQgLz.js";import"./renderedTicksSlice-BrXRBt02.js";import"./index-C11kW9z5.js";import"./fillDefinitions-DerFioMM.js";import"./CartesianChart-DfyTwsjJ.js";import"./chartDataContext-BxtHrCAN.js";import"./CategoricalChart-BQSpzubN.js";import"./getRadiusAndStrokeWidthFromDot-5qd4JOEa.js";import"./Layer-BhF1jnMq.js";import"./dataEntryStyles-Cc_I-tb-.js";import"./Label-CeNdlwLb.js";import"./Text-gQ-ASo_x.js";import"./ZIndexLayer-Cm56qJDy.js";import"./ActivePoints-B54iT7zp.js";import"./Dot-DxEuLtTu.js";import"./types-DTpymSEM.js";import"./activeStyles-Su-J3YcR.js";import"./useAnimationId-B4BJ9g9K.js";import"./Symbols-B6-cm_g-.js";import"./symbol-BK5Ivqau.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-B7hLF6LH.js";import"./ActiveShapeUtils-RDbIeMvZ.js";import"./Curve-BUxHy5Qu.js";import"./step-nA2mZAE0.js";import"./useEffectiveDataKey-Cvqt_JPz.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},mt=["CustomizedLabel"];var a,m,p;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
