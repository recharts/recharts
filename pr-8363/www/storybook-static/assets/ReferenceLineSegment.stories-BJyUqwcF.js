import{R as e}from"./iframe-CRrtfLb2.js";import{R as i}from"./zIndexSlice-DTennfb0.js";import{C as n}from"./ComposedChart-CMQRHV5q.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-2p0l8dr8.js";import{X as s}from"./XAxis-C2XqqMvF.js";import{Y as c}from"./YAxis-BuPeFTcG.js";import{L as d}from"./Line-DDjtoMhi.js";import{R as g}from"./ReferenceLine-CEY4Oe2q.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CZliy3Eh.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-CBmRjKgy.js";import"./index-BWgMsIID.js";import"./index-B86t54Lb.js";import"./RechartsWrapper-BkrK1w_b.js";import"./axisSelectors-BbN-aiTN.js";import"./polarAxisSelectors-T7pm0ai7.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-BJ9xiaff.js";import"./index-BXaRdbp6.js";import"./index-B2xiNQZx.js";import"./renderedTicksSlice-BI2r8plP.js";import"./index-CEtFUDdL.js";import"./fillDefinitions-B31WjzfM.js";import"./CartesianChart-Dr5R05_5.js";import"./chartDataContext-DBrzHQCk.js";import"./CategoricalChart-AheZGmKc.js";import"./CartesianAxis-BWyYVp5_.js";import"./Layer-DX22OSDY.js";import"./Text-B9Feafql.js";import"./ZIndexLayer-CzeZzYU2.js";import"./Label-D_JyEHev.js";import"./types-LHbqd5Q6.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./getRadiusAndStrokeWidthFromDot-C1CdNQ9M.js";import"./Curve-CZ443dfh.js";import"./step-QK9Rgwb-.js";import"./path-BBMZd4YL.js";import"./dataEntryStyles-Dq-wLSxL.js";import"./ActivePoints-CCRJ746F.js";import"./Dot-Cg0HXY4S.js";import"./activeStyles-yGRqoWaX.js";import"./useAnimationId-sW8ssOqG.js";import"./Symbols-D74qAl5E.js";import"./symbol-CJ0F7eu2.js";import"./ErrorBarContext-ye2If_3x.js";import"./SetGraphicalItem-DTO0B6c9.js";import"./ActiveShapeUtils-D6PZYCSO.js";import"./useEffectiveDataKey-CnDZGNm2.js";import"./CartesianScaleHelper-C9Oze4oB.js";const de={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},ge=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
  render: () => {
    return <ResponsiveContainer width="100%" height={500}>
        <ComposedChart data={pageData} margin={{
        top: 5,
        right: 30,
        left: 20,
        bottom: 5
      }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis type="number" />
          <Line dataKey="uv" />
          <ReferenceLine segment={[{
          x: 'Page A',
          y: 0
        }, {
          x: 'Page E',
          y: 1500
        }]} />
        </ComposedChart>
      </ResponsiveContainer>;
  }
}`,...(m=(o=t.parameters)==null?void 0:o.docs)==null?void 0:m.source}}};export{t as Segment,ge as __namedExportsOrder,de as default};
