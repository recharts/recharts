import{R as r}from"./iframe-Dg962OOE.js";import{R as c}from"./zIndexSlice-NEUv1nSG.js";import{C as d}from"./ComposedChart-Bux-s6Dg.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-BEWuTB6X.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Dk372i2S.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-BNgRbfxm.js";import"./index-DsC_2qE7.js";import"./index-CYxIf5h3.js";import"./RechartsWrapper-h6FxJx0I.js";import"./axisSelectors-DHXsc6dX.js";import"./polarAxisSelectors-BqEi16ba.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-BkEah9JZ.js";import"./index-C4iOi5-m.js";import"./index-BgHSLIrK.js";import"./renderedTicksSlice-BSynn5Xr.js";import"./index-CNAJWgRh.js";import"./fillDefinitions-DRAvggfX.js";import"./CartesianChart-CuFCngbl.js";import"./chartDataContext-DLlBwovh.js";import"./CategoricalChart-ZJNf7ers.js";import"./getRadiusAndStrokeWidthFromDot-ttyw2wX1.js";import"./Layer-CyG9CQx4.js";import"./dataEntryStyles-g17TAK6Z.js";import"./Label-6z6vnijk.js";import"./Text-B_LuojxQ.js";import"./ZIndexLayer-Bzv5NFAf.js";import"./ActivePoints-D3FQucVp.js";import"./Dot-NrzofYqF.js";import"./types-B5Jiho_R.js";import"./activeStyles-CNe184qR.js";import"./useAnimationId-B_p9iaPp.js";import"./Symbols-Cu0ntohX.js";import"./symbol-Bqzk9znQ.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-0za3WpfG.js";import"./ActiveShapeUtils-BACljKSu.js";import"./Curve-ut59z3Ex.js";import"./step-xmw-RAxf.js";import"./useZoomAwareAnimation-B6vsLUn3.js";import"./useEffectiveDataKey-kM_jF42p.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},pt=["CustomizedLabel"];var m,a,p;t.parameters={...t.parameters,docs:{...(m=t.parameters)==null?void 0:m.docs,source:{originalSource:`{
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
