import{R as r}from"./iframe-BCSeGXH-.js";import{R as c}from"./zIndexSlice-BsLI28d2.js";import{C as d}from"./ComposedChart-DZeYvfzz.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-Dmcy0581.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-C1FTWPv8.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-DRCgzMSh.js";import"./index-nJpALAPJ.js";import"./index-CN-7q8K-.js";import"./RechartsWrapper-BzNRmi5s.js";import"./axisSelectors-BLLpQPwB.js";import"./polarAxisSelectors-CuuXhQkS.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-Bo5YB0HF.js";import"./index-B4pkJZky.js";import"./renderedTicksSlice-BWZ5D3nw.js";import"./index-CsXjfxL8.js";import"./fillDefinitions-EzdXQGaD.js";import"./CartesianChart-CLuV8LN2.js";import"./chartDataContext-BxajOORo.js";import"./CategoricalChart-DVAFXxZT.js";import"./getRadiusAndStrokeWidthFromDot-7vvaAohl.js";import"./Layer-DSQHAp76.js";import"./dataEntryStyles-BMQy8YoN.js";import"./Label-BVkLvt1k.js";import"./Text-CAa9_-mN.js";import"./ZIndexLayer-BvtYzSGt.js";import"./ActivePoints-CrzRfpbw.js";import"./Dot-Btum6z-u.js";import"./types-BhYsPHJf.js";import"./activeStyles-YJNcFyvu.js";import"./useAnimationId-D6ntiiDx.js";import"./Symbols-BCOCoyME.js";import"./symbol-BC9nP4je.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-s-qMPmtE.js";import"./ActiveShapeUtils-B1ky8bse.js";import"./Curve-en4BisUf.js";import"./step-CHw4S6Ov.js";import"./useEffectiveDataKey-DoImFCMH.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},mt=["CustomizedLabel"];var a,m,p;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
