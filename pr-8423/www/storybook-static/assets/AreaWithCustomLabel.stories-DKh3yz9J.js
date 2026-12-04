import{R as r}from"./iframe-h794G4Sj.js";import{R as c}from"./zIndexSlice-fa8JD1c9.js";import{C as d}from"./ComposedChart-D7oSHoNP.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-BVxrvHuF.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-De7ErHWO.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-BFpNA_gk.js";import"./index-BZ0Ccd3G.js";import"./index-DBGzGKlO.js";import"./RechartsWrapper-m6iQ7cUB.js";import"./axisSelectors-SSDbeytH.js";import"./polarAxisSelectors-BMHHxtCy.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DqT7rVOj.js";import"./index-CUkUjyeS.js";import"./index-Q5WUkjul.js";import"./renderedTicksSlice-D373awOc.js";import"./index-DD1DHM3v.js";import"./fillDefinitions-C6k7Ztsx.js";import"./CartesianChart-TpkrowFj.js";import"./chartDataContext-DAXHxWmA.js";import"./CategoricalChart-Cl_ShRLp.js";import"./getRadiusAndStrokeWidthFromDot-PQYduJc7.js";import"./Layer-op-XsDsj.js";import"./dataEntryStyles-D-UKgLz5.js";import"./Label-Cmvz8pQK.js";import"./Text-D1POLMSv.js";import"./ZIndexLayer-DZTbsFii.js";import"./ActivePoints-EndlbhNH.js";import"./Dot-l0LL_Usk.js";import"./types-DUcX0zXJ.js";import"./activeStyles-D-M9lTY0.js";import"./useAnimationId-B8KuKJI3.js";import"./Symbols-D0gQs-bd.js";import"./symbol-BTcFaYQk.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-CKGXrCVU.js";import"./ActiveShapeUtils-iO6Nil77.js";import"./Curve-C2yn6o_B.js";import"./step-vZRgJBmN.js";import"./useZoomAwareAnimation-DJ8ZkwK1.js";import"./useEffectiveDataKey-DNsSTqkn.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},pt=["CustomizedLabel"];var m,a,p;t.parameters={...t.parameters,docs:{...(m=t.parameters)==null?void 0:m.docs,source:{originalSource:`{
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
