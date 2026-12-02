import{R as r}from"./iframe-CaRL06_q.js";import{R as c}from"./zIndexSlice-B3-EXDSn.js";import{C as d}from"./ComposedChart-DxHjwnGk.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-Bpf0oMoq.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BUuP1dQg.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-CZtCFflw.js";import"./index-CUFtJBvv.js";import"./index-Cc-J8AIn.js";import"./RechartsWrapper-B5H8LQiG.js";import"./axisSelectors-DupxNv6A.js";import"./polarAxisSelectors-Dd4CfOxC.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Bab0EpP9.js";import"./index-BKhD2lkw.js";import"./index-C1vFXapm.js";import"./renderedTicksSlice-s_xYCdAI.js";import"./index-D7zmHCNL.js";import"./fillDefinitions-Dxrl2rgS.js";import"./CartesianChart-BikTPWpC.js";import"./chartDataContext-C4XNpRE_.js";import"./CategoricalChart-BimSVwvC.js";import"./getRadiusAndStrokeWidthFromDot-C9XRDHaU.js";import"./Layer-Da0BtykQ.js";import"./dataEntryStyles-BgKJkCCn.js";import"./Label-Duy8SWvw.js";import"./Text-nLI6TPLL.js";import"./ZIndexLayer-Bytx5pPT.js";import"./ActivePoints-DyMAtBIb.js";import"./Dot-JRRSf6r7.js";import"./types-Bla6_F2g.js";import"./activeStyles-DPgNHHFj.js";import"./useAnimationId-vGkXRffO.js";import"./Symbols-6yz78P14.js";import"./symbol-D_xubDJC.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-C1Nsg2Ts.js";import"./ActiveShapeUtils-CComG5R9.js";import"./Curve-CWaMq-Km.js";import"./step-BmFHMx3z.js";import"./useZoomAwareAnimation-CzCBLYqu.js";import"./useEffectiveDataKey-Bzczi6sA.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},pt=["CustomizedLabel"];var m,a,p;t.parameters={...t.parameters,docs:{...(m=t.parameters)==null?void 0:m.docs,source:{originalSource:`{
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
