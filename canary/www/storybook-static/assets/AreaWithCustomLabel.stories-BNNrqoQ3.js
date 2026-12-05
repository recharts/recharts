import{R as r}from"./iframe-SyaU68yF.js";import{R as c}from"./zIndexSlice-CtNrcv30.js";import{C as d}from"./ComposedChart-BMcDrbCd.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-OfwrJOBg.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DYYilsNf.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-nqqMFDeZ.js";import"./index-lQ9q5kLV.js";import"./index-DFqMgF5o.js";import"./RechartsWrapper-DPkCh3vb.js";import"./axisSelectors-ByZTXujw.js";import"./polarAxisSelectors-Cz3KeMLo.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-ClxiSEd_.js";import"./index-Br2H4P_V.js";import"./index-B1y26Eso.js";import"./renderedTicksSlice-EYL9Ghnn.js";import"./index-CzPF9jRb.js";import"./fillDefinitions-1PXV3F2C.js";import"./CartesianChart-BiMwy-Vl.js";import"./chartDataContext-Dh0kMZfM.js";import"./CategoricalChart-C747QVri.js";import"./getRadiusAndStrokeWidthFromDot--GsJJWGX.js";import"./Layer-D8iz9DIZ.js";import"./dataEntryStyles-DKZoePGl.js";import"./Label-BPPfrLQK.js";import"./Text-Cmeu-ARR.js";import"./ZIndexLayer-BUXhgq2j.js";import"./ActivePoints-D3gGI0mI.js";import"./Dot-DRcnzIEh.js";import"./types-jx6leKxW.js";import"./activeStyles-C0ZUBH63.js";import"./useAnimationId-CWdFf4Aj.js";import"./Symbols-GbjClDzx.js";import"./symbol-C1dSnPg6.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-BMNCtgNE.js";import"./ActiveShapeUtils-CsRWPNO5.js";import"./Curve-CtL_P7_u.js";import"./step-CZIiDLUI.js";import"./useZoomAwareAnimation-D_zuSfcx.js";import"./useEffectiveDataKey-CkNkDFTM.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},pt=["CustomizedLabel"];var m,a,p;t.parameters={...t.parameters,docs:{...(m=t.parameters)==null?void 0:m.docs,source:{originalSource:`{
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
