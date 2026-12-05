import{R as r}from"./iframe-Bckm5bSq.js";import{R as c}from"./zIndexSlice-Dc5JtI-c.js";import{C as d}from"./ComposedChart-9E2WPKHy.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-pMQovCAo.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CGI_cmml.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-99cO2mLl.js";import"./index-Cjrycft9.js";import"./index-DBP3cwFb.js";import"./RechartsWrapper-TzGSj_9B.js";import"./axisSelectors-dvWK1XrU.js";import"./polarAxisSelectors-C9Jrsgsn.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-BvBwnoAm.js";import"./index-pJuYo8T5.js";import"./index-CDbvXbZO.js";import"./renderedTicksSlice-HVGeZEO5.js";import"./index-wwkARlKu.js";import"./fillDefinitions-BEzn8evV.js";import"./CartesianChart-goz5FU2o.js";import"./chartDataContext-BUT4mBJw.js";import"./CategoricalChart-BylKW6yB.js";import"./getRadiusAndStrokeWidthFromDot-BhVSMjcX.js";import"./Layer-DVeIVx2x.js";import"./dataEntryStyles-BvYCFRPB.js";import"./Label-BET-qtSR.js";import"./Text-DcckGGFG.js";import"./ZIndexLayer-Ce0BzuUL.js";import"./ActivePoints-D5-nL6ix.js";import"./Dot-YcBP5Mat.js";import"./types-CB5aRVN8.js";import"./activeStyles-k8EIJGbI.js";import"./useAnimationId-DpAyyOhG.js";import"./Symbols-CXzRiPRq.js";import"./symbol-IDoegTkk.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-CUP2FA63.js";import"./ActiveShapeUtils-DruZJ-Tb.js";import"./Curve-HX9ilKik.js";import"./step-KZYahSzj.js";import"./useZoomAwareAnimation-BPSXg9xx.js";import"./useEffectiveDataKey-C4v9YVms.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},pt=["CustomizedLabel"];var m,a,p;t.parameters={...t.parameters,docs:{...(m=t.parameters)==null?void 0:m.docs,source:{originalSource:`{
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
