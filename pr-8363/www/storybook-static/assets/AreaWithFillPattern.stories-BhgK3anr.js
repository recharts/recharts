import{R as t}from"./iframe-CRrtfLb2.js";import{R as p}from"./zIndexSlice-DTennfb0.js";import{C as m}from"./ComposedChart-CMQRHV5q.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as r}from"./Area--D5gpCZ4.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CZliy3Eh.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-CBmRjKgy.js";import"./index-BWgMsIID.js";import"./index-B86t54Lb.js";import"./RechartsWrapper-BkrK1w_b.js";import"./axisSelectors-BbN-aiTN.js";import"./polarAxisSelectors-T7pm0ai7.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-BJ9xiaff.js";import"./index-BXaRdbp6.js";import"./index-B2xiNQZx.js";import"./renderedTicksSlice-BI2r8plP.js";import"./index-CEtFUDdL.js";import"./fillDefinitions-B31WjzfM.js";import"./CartesianChart-Dr5R05_5.js";import"./chartDataContext-DBrzHQCk.js";import"./CategoricalChart-AheZGmKc.js";import"./getRadiusAndStrokeWidthFromDot-C1CdNQ9M.js";import"./Layer-DX22OSDY.js";import"./dataEntryStyles-Dq-wLSxL.js";import"./Label-D_JyEHev.js";import"./Text-B9Feafql.js";import"./ZIndexLayer-CzeZzYU2.js";import"./ActivePoints-CCRJ746F.js";import"./Dot-Cg0HXY4S.js";import"./types-LHbqd5Q6.js";import"./activeStyles-yGRqoWaX.js";import"./useAnimationId-sW8ssOqG.js";import"./Symbols-D74qAl5E.js";import"./symbol-CJ0F7eu2.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-DTO0B6c9.js";import"./ActiveShapeUtils-D6PZYCSO.js";import"./Curve-CZ443dfh.js";import"./step-QK9Rgwb-.js";import"./useEffectiveDataKey-CnDZGNm2.js";const tt={title:"Examples/cartesian/Area/With Fill Pattern"},[s,i]=[600,300],e={render:()=>t.createElement(p,{width:"100%",height:i},t.createElement(m,{width:s,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},t.createElement("defs",null,t.createElement("pattern",{id:"left",width:"12",height:"4",patternUnits:"userSpaceOnUse"},t.createElement("rect",{width:"4",height:"4",fill:"#8884d8"})),t.createElement("pattern",{id:"right",width:"8",height:"4",patternUnits:"userSpaceOnUse",patternTransform:"rotate(45)"},t.createElement("rect",{width:"4",height:"4",fill:"#82ca9d"}))),t.createElement(r,{type:"monotone",dataKey:"x",stroke:"#8884d8",fillOpacity:1,fill:"url(#left)"}),t.createElement(r,{type:"monotone",dataKey:"y",stroke:"#82ca9d",fillOpacity:1,fill:"url(#right)"})))},et=["FillPattern"];var o,a,n;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
  render: () => {
    return <ResponsiveContainer width="100%" height={surfaceHeight}>
        <ComposedChart width={surfaceWidth} height={surfaceHeight} margin={{
        top: 20,
        right: 20,
        bottom: 20,
        left: 20
      }} data={coordinateWithValueData}>
          <defs>
            <pattern id="left" width="12" height="4" patternUnits="userSpaceOnUse">
              <rect width="4" height="4" fill="#8884d8" />
            </pattern>
            <pattern id="right" width="8" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
              <rect width="4" height="4" fill="#82ca9d" />
            </pattern>
          </defs>
          <Area type="monotone" dataKey="x" stroke="#8884d8" fillOpacity={1} fill="url(#left)" />
          <Area type="monotone" dataKey="y" stroke="#82ca9d" fillOpacity={1} fill="url(#right)" />
        </ComposedChart>
      </ResponsiveContainer>;
  }
}`,...(n=(a=e.parameters)==null?void 0:a.docs)==null?void 0:n.source}}};export{e as FillPattern,et as __namedExportsOrder,tt as default};
