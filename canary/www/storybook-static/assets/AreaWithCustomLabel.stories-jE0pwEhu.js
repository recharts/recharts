import{R as r}from"./iframe-DzthBYZt.js";import{R as c}from"./zIndexSlice-BEpJov5u.js";import{C as d}from"./ComposedChart-CZ2oEr3X.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-BH20B-h5.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DEfT8M9a.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-BoAbQbWW.js";import"./index-U0l50YLF.js";import"./index-nwW05rAR.js";import"./RechartsWrapper-L3CfS_7R.js";import"./axisSelectors-kXjGN2da.js";import"./polarAxisSelectors-B5W6divV.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-YqNElM9u.js";import"./index-CHKmP4QD.js";import"./index-t71xcHn0.js";import"./renderedTicksSlice-CuyLe65h.js";import"./index-C54fTeh5.js";import"./fillDefinitions-DnYplCGu.js";import"./CartesianChart-1MCK8zFq.js";import"./chartDataContext-iCkPeVZm.js";import"./CategoricalChart-Cu4Sg0AW.js";import"./getRadiusAndStrokeWidthFromDot-BMfctWBY.js";import"./Layer-BDfba7Jl.js";import"./dataEntryStyles-BRNI2Jq9.js";import"./Label-OzVVxp-9.js";import"./Text-pChCL-5H.js";import"./ZIndexLayer-9IUZRBY8.js";import"./ActivePoints-DJ--Rf80.js";import"./Dot-lrdoeUaX.js";import"./types-BR4bX9PV.js";import"./activeStyles-DXuYBkWN.js";import"./useAnimationId-B8S2grig.js";import"./Symbols-Dj-3AmvY.js";import"./symbol-dqbUL8g-.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-CKV0fRzz.js";import"./ActiveShapeUtils-CikYXIG_.js";import"./Curve-B6xuPN7L.js";import"./step-hgT-7iLg.js";import"./useZoomAwareAnimation-uP-bc0gK.js";import"./useEffectiveDataKey-CR5Up-rh.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},pt=["CustomizedLabel"];var m,a,p;t.parameters={...t.parameters,docs:{...(m=t.parameters)==null?void 0:m.docs,source:{originalSource:`{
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
