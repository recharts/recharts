import{R as r}from"./iframe-25SgtaQ2.js";import{R as c}from"./zIndexSlice-C7M5reVY.js";import{C as d}from"./ComposedChart-BQtw_qhC.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-082hLDJl.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-UBoi2Sg8.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-C45XkcTN.js";import"./index-B-EcK09u.js";import"./index-C1HO_YY8.js";import"./RechartsWrapper-Dbo5sz8r.js";import"./axisSelectors-B8qBnDiG.js";import"./polarAxisSelectors-Csc4DKL_.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-j5TH2vaA.js";import"./index-Cd1QIUbL.js";import"./renderedTicksSlice-DMAbPBe3.js";import"./index-kXpQY95D.js";import"./fillDefinitions-PFf30y5w.js";import"./CartesianChart-w3QAO7oW.js";import"./chartDataContext-B1nrqHdl.js";import"./CategoricalChart-DxOYunwh.js";import"./getRadiusAndStrokeWidthFromDot-WgIkWlxQ.js";import"./Layer-CiCD1wu9.js";import"./dataEntryStyles-CzLMzSWp.js";import"./Label-Cm87CCdn.js";import"./Text-Cgcw9N4w.js";import"./ZIndexLayer-BSlcqeak.js";import"./ActivePoints-roKruvn3.js";import"./Dot-jpDm161s.js";import"./types-DysfE8QQ.js";import"./activeStyles-Dh1XJVdb.js";import"./useAnimationId-BGhdQ1FH.js";import"./Symbols-D3qEqDrP.js";import"./symbol-C12ysa3o.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-7hn-H4aM.js";import"./ActiveShapeUtils-D6QA4XHr.js";import"./Curve-CG5AexMU.js";import"./step-CKqQwnZo.js";import"./useEffectiveDataKey-BAHiNkwc.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},mt=["CustomizedLabel"];var a,m,p;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
