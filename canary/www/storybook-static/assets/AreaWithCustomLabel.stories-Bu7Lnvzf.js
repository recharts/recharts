import{R as r}from"./iframe-CtulUv4G.js";import{R as c}from"./zIndexSlice-ZsWtqoy6.js";import{C as d}from"./ComposedChart-DEVTszgm.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-CdhR17Z_.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BprNLFZP.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-Bk7BLiIJ.js";import"./index-hWhLFGUV.js";import"./index-C0GMTYyz.js";import"./RechartsWrapper-DL0-5uqz.js";import"./axisSelectors-BiPiF0XT.js";import"./polarAxisSelectors-DpugXGbb.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-DDey-cEE.js";import"./index-BFtSMnI2.js";import"./renderedTicksSlice-BaVZ0Bh5.js";import"./index-BHvYEmga.js";import"./fillDefinitions-Cvxtk0yS.js";import"./CartesianChart-ov2yrkbv.js";import"./chartDataContext-Bk-_kNER.js";import"./CategoricalChart-CZreooen.js";import"./useIsDotOffScreen-CP3XFyNX.js";import"./dataEntryStyles-Gwnus6bL.js";import"./Label-BmZxcZn9.js";import"./Text-DN2TpXJi.js";import"./ZIndexLayer-DBXbtuOb.js";import"./Layer-DCKx1UVE.js";import"./ActivePoints-C0EKXb6p.js";import"./Dot-CEw3PWp5.js";import"./types-BmC3RI_j.js";import"./Symbols-BZ1RoDQ3.js";import"./symbol-qOVMjO4X.js";import"./path-BBMZd4YL.js";import"./activeStyles-Ck9dFP2A.js";import"./useAnimationId-CxVGMR2Z.js";import"./SetGraphicalItem-BrMCrePp.js";import"./ActiveShapeUtils-BN1Z-zyX.js";import"./Curve-yBsx1U83.js";import"./step-DjmWGuCp.js";import"./useEffectiveDataKey-IVs5Qbs2.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},mt=["CustomizedLabel"];var a,m,p;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
