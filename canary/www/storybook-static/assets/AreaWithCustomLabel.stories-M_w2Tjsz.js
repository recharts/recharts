import{R as r}from"./iframe-CFz3XxIi.js";import{R as c}from"./zIndexSlice-DcOdJCFF.js";import{C as d}from"./ComposedChart-DO9J_7b4.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-COKIAZy7.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DignaPzi.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-Xi5HZpkf.js";import"./index-mgJbNfuc.js";import"./index-BnbZfij5.js";import"./RechartsWrapper-uxOT7Fu9.js";import"./axisSelectors-DvDNH-p_.js";import"./polarAxisSelectors-DhGKSWJp.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dyg3k455.js";import"./index-C3v2LBYD.js";import"./index-DmWqShtL.js";import"./renderedTicksSlice-DGtTVD_8.js";import"./index-F4vUHq70.js";import"./fillDefinitions-BqeGUzQu.js";import"./CartesianChart-D6U18emK.js";import"./chartDataContext-C8jA4_nw.js";import"./CategoricalChart-DfHUms9A.js";import"./getRadiusAndStrokeWidthFromDot-D1VdBoYM.js";import"./Layer-DX2_EdRe.js";import"./dataEntryStyles-nQT_r8ZF.js";import"./Label-DNX4UgvP.js";import"./Text-Cy2aVMR_.js";import"./ZIndexLayer-S5FQWUTI.js";import"./ActivePoints-a5sFZbQW.js";import"./Dot-gxUASLNJ.js";import"./types-B9Aji4Dh.js";import"./activeStyles-e3AZqyGv.js";import"./useAnimationId-b8Uq6vh3.js";import"./Symbols-CQc3xfHC.js";import"./symbol-CPLY1qtz.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-Dxapk-En.js";import"./ActiveShapeUtils-Cj3Kf7Nl.js";import"./Curve-CLn2ebgz.js";import"./step-9iU2A5CZ.js";import"./useZoomAwareAnimation-CMVkx_ne.js";import"./useEffectiveDataKey-Ds7Kq1Ok.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},pt=["CustomizedLabel"];var m,a,p;t.parameters={...t.parameters,docs:{...(m=t.parameters)==null?void 0:m.docs,source:{originalSource:`{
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
