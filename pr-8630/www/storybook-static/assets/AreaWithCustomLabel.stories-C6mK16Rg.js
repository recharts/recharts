import{R as r}from"./iframe-1e11vV5p.js";import{R as c}from"./zIndexSlice-rFvo2E1D.js";import{C as d}from"./ComposedChart-B6CJQpa0.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-BUnQ2Bz5.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DI_R2EkP.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-DEUH5P5M.js";import"./index-DNu5yY4L.js";import"./index-BYhYZVEo.js";import"./RechartsWrapper-5jzDtKuj.js";import"./axisSelectors-DDN7KbDW.js";import"./polarAxisSelectors-ii9KxPFT.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-C0DASCQo.js";import"./index-1wzRIb0H.js";import"./renderedTicksSlice-BPP43T8m.js";import"./index-C2kbPmuE.js";import"./fillDefinitions-Blt02Q5D.js";import"./CartesianChart-9NFy5oYC.js";import"./chartDataContext-_YAR3VwK.js";import"./CategoricalChart-CkjIT04H.js";import"./getRadiusAndStrokeWidthFromDot-JvCU-VcN.js";import"./Layer-BuT6GNDu.js";import"./dataEntryStyles-Co2BEJkW.js";import"./Label-GtNzAOhP.js";import"./Text-EI2abP9K.js";import"./ZIndexLayer-B4AtOBlt.js";import"./ActivePoints-DltCAZGo.js";import"./Dot-DVtiPxgY.js";import"./types-C8rFaOri.js";import"./activeStyles-DTkgPncn.js";import"./useAnimationId-BM3_wscp.js";import"./Symbols-BaZe2wAK.js";import"./symbol-Bfx3ZmSU.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-DAv6DhE2.js";import"./ActiveShapeUtils-1mHfaY4z.js";import"./Curve-FfxLL7BE.js";import"./step-wUaPeTjL.js";import"./useEffectiveDataKey-DDOGJ3QC.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},mt=["CustomizedLabel"];var a,m,p;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
