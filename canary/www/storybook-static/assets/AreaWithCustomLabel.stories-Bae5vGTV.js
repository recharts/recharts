import{R as r}from"./iframe-DEGog6Sy.js";import{R as c}from"./zIndexSlice-BZNesHFe.js";import{C as d}from"./ComposedChart-CRzQAw6w.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-DLw8PkqF.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-ChWqVELY.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-Be1J_UOq.js";import"./index-uphHZ_U5.js";import"./index-DuxwfOOd.js";import"./RechartsWrapper-DTYbUwup.js";import"./axisSelectors-DSP5KzFc.js";import"./polarAxisSelectors-BmGXggnm.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BukAoiK1.js";import"./index-Czy1idlt.js";import"./renderedTicksSlice-MotRMQqI.js";import"./index-BAgYckhG.js";import"./fillDefinitions-Dt6wS0Y5.js";import"./CartesianChart-CWI-lp9e.js";import"./chartDataContext-Bzi1Edfp.js";import"./CategoricalChart-BO73n96D.js";import"./getRadiusAndStrokeWidthFromDot-D0wK3f9z.js";import"./Layer-YZgL1PQ9.js";import"./dataEntryStyles-C2F8TMIn.js";import"./Label-BfBjz84R.js";import"./Text-737nv4RA.js";import"./ZIndexLayer-8MyzGMBM.js";import"./ActivePoints-CW6ibmjQ.js";import"./Dot-DXFradZq.js";import"./types-Cd2ftf34.js";import"./activeStyles-BTR3bmBv.js";import"./useAnimationId-DKBReZBE.js";import"./Symbols-8seA2ZHm.js";import"./symbol-BRfCX2-e.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-5R4GfY1z.js";import"./ActiveShapeUtils-2Nk5vnOI.js";import"./Curve-4aYIwpcs.js";import"./step-DFKql3Yj.js";import"./useEffectiveDataKey-BTBWDJNP.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},mt=["CustomizedLabel"];var a,m,p;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
