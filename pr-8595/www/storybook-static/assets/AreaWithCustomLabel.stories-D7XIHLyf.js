import{R as r}from"./iframe-270o8fRF.js";import{R as c}from"./zIndexSlice-8CmFnx-v.js";import{C as d}from"./ComposedChart-Kx7WYrZw.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-iNvfd1JQ.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CjLv_mo_.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-C_Za_naH.js";import"./index-Cg4DUcLA.js";import"./index-DMBuWWFU.js";import"./RechartsWrapper-BDP0j2r9.js";import"./axisSelectors-BHb8LXr8.js";import"./polarAxisSelectors-BOeLI5I6.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-DZg1f8yJ.js";import"./index-BIWZ481s.js";import"./renderedTicksSlice-C_BJymPs.js";import"./index-EjjQEn7K.js";import"./fillDefinitions-eQ9outAy.js";import"./CartesianChart-COOEt3_X.js";import"./chartDataContext-CENL9rBJ.js";import"./CategoricalChart-BN00J4LX.js";import"./getRadiusAndStrokeWidthFromDot-DZ_eFgeD.js";import"./Layer-WXMbdtW-.js";import"./dataEntryStyles-dMse4r3n.js";import"./Label-DOzauIyW.js";import"./Text-DPdZ8_YB.js";import"./ZIndexLayer-BgdQOZcl.js";import"./ActivePoints-B7RhNNEd.js";import"./Dot-DpvaiEt1.js";import"./types-DLlGyLV-.js";import"./activeStyles-DczMtoVN.js";import"./useAnimationId-D-_tUqe3.js";import"./Symbols-BZQVX96D.js";import"./symbol-BKW1wqsQ.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-Cjw1vAFu.js";import"./ActiveShapeUtils-iMnBXZ_G.js";import"./Curve-D1aCEeY5.js";import"./step-ZL33dU4W.js";import"./useEffectiveDataKey-Buclxaca.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},mt=["CustomizedLabel"];var a,m,p;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
