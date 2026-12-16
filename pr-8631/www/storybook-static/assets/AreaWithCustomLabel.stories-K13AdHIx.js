import{R as r}from"./iframe-BYkl-q3t.js";import{R as c}from"./zIndexSlice-CIRIW5jI.js";import{C as d}from"./ComposedChart-zNvbabPr.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-Ba96sjlP.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-B-sHwmlK.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-pYAGJl3D.js";import"./index-DNA7qG4O.js";import"./index-DrIs3gtX.js";import"./RechartsWrapper-YI2uttr9.js";import"./axisSelectors-W_ykSXZ_.js";import"./polarAxisSelectors-DvyO_1Ms.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CmZ3MaYV.js";import"./index-D4bmVYCT.js";import"./renderedTicksSlice-C5cSAYBt.js";import"./index-DEGRAyTS.js";import"./fillDefinitions-BdwYBwdo.js";import"./CartesianChart-BiA0h5_n.js";import"./chartDataContext-BpgeUgn8.js";import"./CategoricalChart-CWirh4rq.js";import"./getRadiusAndStrokeWidthFromDot-CQqt064w.js";import"./Layer-GMws9D_8.js";import"./dataEntryStyles-CBO4PeiP.js";import"./Label-C1CRqp6E.js";import"./Text-3IHzhwaL.js";import"./ZIndexLayer-CDP4nt0A.js";import"./ActivePoints-DdQ2GoOi.js";import"./Dot-C1eFxEVJ.js";import"./types-D2jXLj7X.js";import"./activeStyles-CqK77Q75.js";import"./useAnimationId-BC7UY558.js";import"./Symbols-B7riXMoP.js";import"./symbol-CU_jl2Fv.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-cIWILo4T.js";import"./ActiveShapeUtils-Cq92URph.js";import"./Curve-DfCBHKH1.js";import"./step-Do7EAYmO.js";import"./useEffectiveDataKey-Dzc8yERK.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},mt=["CustomizedLabel"];var a,m,p;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
