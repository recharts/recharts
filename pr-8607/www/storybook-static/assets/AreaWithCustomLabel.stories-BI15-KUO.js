import{R as r}from"./iframe-XS4B2g3a.js";import{R as c}from"./zIndexSlice-C4iywRmo.js";import{C as d}from"./ComposedChart-BIMmyGCe.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-B5agBz5b.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Cd_RTWlE.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-D_-egrGa.js";import"./index-Y9Rhs6rh.js";import"./index-BtgSxlWd.js";import"./RechartsWrapper-ZyHaY6GT.js";import"./axisSelectors-Bdp0vA1p.js";import"./polarAxisSelectors-bpLVCk5r.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-8c5WlgpL.js";import"./index-h2bMB0Xn.js";import"./renderedTicksSlice-B7bzkb46.js";import"./index-iJW0u1vq.js";import"./fillDefinitions-BCkgSkxb.js";import"./CartesianChart-CziFnfJ6.js";import"./chartDataContext-wKuF9BEO.js";import"./CategoricalChart-CMqVDopo.js";import"./getMaxDotSize-oQYfiLsA.js";import"./dataEntryStyles-NTIbzpIj.js";import"./Label-eY9KIBG0.js";import"./Text-Jqds_VhH.js";import"./ZIndexLayer-CQ-T75kk.js";import"./Layer-lpzpwqMR.js";import"./ActivePoints-CuCk68SB.js";import"./Dot-Ci2IfaZW.js";import"./types-C0SV9NMN.js";import"./Symbols-BxLDHhHW.js";import"./symbol-IVdEWpxK.js";import"./path-BBMZd4YL.js";import"./activeStyles-BEIHVCM-.js";import"./useAnimationId-SPTr1Zip.js";import"./SetGraphicalItem-DfwV87hQ.js";import"./ActiveShapeUtils-YfgdNiZD.js";import"./Curve-CxtfRtNX.js";import"./step-BHLmQqSW.js";import"./useEffectiveDataKey-GetV5F6X.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},mt=["CustomizedLabel"];var a,m,p;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
