import{R as r}from"./iframe-s0_rf7DW.js";import{R as c}from"./zIndexSlice-ClQZSm01.js";import{C as d}from"./ComposedChart-BFuKQUQi.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-Mcarcv6B.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BMPAgU1Q.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-BFCeX3_I.js";import"./index-BDRz3qNv.js";import"./index-Cxc_-QFc.js";import"./RechartsWrapper-DO0f9c_t.js";import"./axisSelectors-BoLTL0gn.js";import"./polarAxisSelectors-RRafStiz.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CrYwCV7U.js";import"./index-mZIS-i6P.js";import"./renderedTicksSlice-CFVNfHf6.js";import"./index-DxxcpnVi.js";import"./fillDefinitions-BMcMykjQ.js";import"./CartesianChart-ILYAqc1h.js";import"./chartDataContext-DQuRaVoy.js";import"./CategoricalChart-CFh0YvgB.js";import"./getMaxDotSize-CAjc9k3p.js";import"./dataEntryStyles-BxMnQaaZ.js";import"./Label-BeCHlpuy.js";import"./Text-C2IxLeCO.js";import"./ZIndexLayer-7z1IFK8v.js";import"./Layer-BI3ZjebK.js";import"./ActivePoints-BIkOUXmn.js";import"./Dot-CmpL73fK.js";import"./types-DU8iLrzR.js";import"./Symbols-B7D9V_vJ.js";import"./symbol-BDIP0fYt.js";import"./path-BBMZd4YL.js";import"./activeStyles-B_hFqDL2.js";import"./useAnimationId-I-VaF6qS.js";import"./SetGraphicalItem-ZGG7Le43.js";import"./ActiveShapeUtils-CY3-kOUW.js";import"./Curve-DRZECk9a.js";import"./step-Bgc8metr.js";import"./useEffectiveDataKey-DaDHvW15.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},mt=["CustomizedLabel"];var a,m,p;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
