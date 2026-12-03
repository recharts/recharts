import{R as r}from"./iframe-xSamMAt2.js";import{R as c}from"./zIndexSlice-B6D6nz-k.js";import{C as d}from"./ComposedChart-C7a_sLpP.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-1TBzTckf.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CtACSbDX.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-CSe0YdrT.js";import"./index-BzYhw7Lt.js";import"./index-CWLdq_UW.js";import"./RechartsWrapper-D6nDSK0V.js";import"./axisSelectors-DpYndHRi.js";import"./polarAxisSelectors-YAUNslfK.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DFzsg-L-.js";import"./index-CEUvqRlK.js";import"./index-COYBghZ-.js";import"./renderedTicksSlice-CDedQplA.js";import"./index-l1LLXQv5.js";import"./fillDefinitions-DCVd5027.js";import"./CartesianChart-DeImSvwo.js";import"./chartDataContext-Cw90ouW-.js";import"./CategoricalChart-hgi4u2Cj.js";import"./getRadiusAndStrokeWidthFromDot-CJL8Ut-m.js";import"./Layer-CTGc-K0x.js";import"./dataEntryStyles-7xRwLWjJ.js";import"./Label-BmcTDRwN.js";import"./Text-Bj5BgFXV.js";import"./ZIndexLayer-CcrcQCA5.js";import"./ActivePoints-o7DdhO5e.js";import"./Dot-ByAvfgcx.js";import"./types-Dtqsw26i.js";import"./activeStyles-DhY_mseZ.js";import"./useAnimationId-MZK6ttd2.js";import"./Symbols-8NcEaW1n.js";import"./symbol-CaD_siND.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-Jn4xtAjv.js";import"./ActiveShapeUtils-8tt5vLaA.js";import"./Curve-DX4EHsBg.js";import"./step-CGNkKFow.js";import"./useZoomAwareAnimation-C-5zgueW.js";import"./useEffectiveDataKey-Cw5fZiBr.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},pt=["CustomizedLabel"];var m,a,p;t.parameters={...t.parameters,docs:{...(m=t.parameters)==null?void 0:m.docs,source:{originalSource:`{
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
