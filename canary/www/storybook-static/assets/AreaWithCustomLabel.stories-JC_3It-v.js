import{R as r}from"./iframe-DyBV2mI_.js";import{R as c}from"./zIndexSlice-DLfQjP_w.js";import{C as d}from"./ComposedChart-CFxaXdpu.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-CYkir0wA.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CDX6pAov.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-FB-WAGaG.js";import"./index-Dt6eFUPw.js";import"./index-BVPnsByl.js";import"./RechartsWrapper-BIsW3x3q.js";import"./axisSelectors-BQ1z9j9P.js";import"./polarAxisSelectors-DzNhBx7U.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-7JpMUGO3.js";import"./index-DRD6jef1.js";import"./index-dAAr4Ymw.js";import"./renderedTicksSlice--l3f3Bwo.js";import"./index-BaK4wFtT.js";import"./fillDefinitions-CW2CjTmB.js";import"./CartesianChart-BrnS5PnU.js";import"./chartDataContext-OhPEEELT.js";import"./CategoricalChart-CeOKTw1D.js";import"./getRadiusAndStrokeWidthFromDot-CQIEDE22.js";import"./Layer-Dx0NtBQ5.js";import"./dataEntryStyles-C6zY_ed5.js";import"./Label-62X-Fp1o.js";import"./Text-BS3g4wrc.js";import"./ZIndexLayer-1JmuSZOQ.js";import"./ActivePoints-CQ_D5W8Z.js";import"./Dot-MM1aCWz9.js";import"./types-Blkc_O9S.js";import"./activeStyles-DbxuyozD.js";import"./useAnimationId-D4-u5QNn.js";import"./Symbols-DzqTWIyH.js";import"./symbol-BdPgkXNH.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-C7b2sY1B.js";import"./ActiveShapeUtils-CPiHb3xD.js";import"./Curve-BIV2Q90l.js";import"./step-u6Vpgo-8.js";import"./useZoomAwareAnimation-dxsJOMhW.js";import"./useEffectiveDataKey-DcDuexdL.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},pt=["CustomizedLabel"];var m,a,p;t.parameters={...t.parameters,docs:{...(m=t.parameters)==null?void 0:m.docs,source:{originalSource:`{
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
