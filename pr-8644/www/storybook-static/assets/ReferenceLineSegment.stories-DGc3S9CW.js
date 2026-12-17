import{R as e}from"./iframe-DeebgLal.js";import{R as i}from"./zIndexSlice-COx_6zQ2.js";import{C as n}from"./ComposedChart-PPS-t17b.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-Cu-HuZRX.js";import{X as s}from"./XAxis-CXwC9fK5.js";import{Y as c}from"./YAxis-xEAGR5MB.js";import{L as d}from"./Line-C2PeRWeT.js";import{R as g}from"./ReferenceLine-bhR0pGKT.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BF_Ik0EN.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-yVAqzkvl.js";import"./index-C-4pVl2r.js";import"./index-CMgEyQvv.js";import"./RechartsWrapper-Zs5ASBRm.js";import"./axisSelectors-BgHuXk5E.js";import"./polarAxisSelectors-dSOWPi2z.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BzqwJfmv.js";import"./index-CEQe_rUR.js";import"./renderedTicksSlice-BLMkyz5A.js";import"./index-BEfqcz7H.js";import"./fillDefinitions-CchhGDS9.js";import"./CartesianChart-CSp4WA40.js";import"./chartDataContext-k836aLI8.js";import"./CategoricalChart-BOYsLQ6Y.js";import"./CartesianAxis-DNY8_xEI.js";import"./tags-1ets24TJ.js";import"./Layer-C1H2TXeb.js";import"./Text-B5JiLPeR.js";import"./ZIndexLayer-Csp3jnXC.js";import"./Label-DP6mEX__.js";import"./types-Cw4oBOhT.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getMaxDotSize-D4-Fmya1.js";import"./dataEntryStyles-CwnZy3uF.js";import"./Curve-Ce7fegGX.js";import"./step-kQeiipgd.js";import"./path-BBMZd4YL.js";import"./useAnimationId-ae5r3jJ8.js";import"./ActivePoints-CFlawSLv.js";import"./Dot-BYvoHKcM.js";import"./Symbols-cyDK3CYW.js";import"./symbol-CF9iXX5d.js";import"./activeStyles-CqFYDsPv.js";import"./ErrorBarContext-DMX713TJ.js";import"./SetGraphicalItem-x0m_S020.js";import"./ActiveShapeUtils-D9AoOZWQ.js";import"./useEffectiveDataKey-CtjZAtMe.js";import"./CartesianScaleHelper-C9Oze4oB.js";const de={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},ge=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
