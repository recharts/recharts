import{R as e}from"./iframe-B6H3bphw.js";import{R as i}from"./zIndexSlice-J6Ddc4B9.js";import{C as n}from"./ComposedChart-ZQueJczr.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-BGSxao09.js";import{X as s}from"./XAxis-DHpxDDqE.js";import{Y as c}from"./YAxis-CZ4qZtH5.js";import{L as d}from"./Line-BjUBgBRj.js";import{R as g}from"./ReferenceLine-BWYbXGzT.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-D3W1MoZg.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-CrNW_Pka.js";import"./index-7ythTWwE.js";import"./index-CKQTIciX.js";import"./RechartsWrapper-DpkwEj6E.js";import"./axisSelectors-mOZs4BA2.js";import"./polarAxisSelectors-C3tSrBxi.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CwD4oQL-.js";import"./index-Dt7RZCgn.js";import"./renderedTicksSlice-DvqmGiCd.js";import"./index-BUKCsSym.js";import"./fillDefinitions-BQVlUd8F.js";import"./CartesianChart-ovhYKs8Y.js";import"./chartDataContext-Dq_yJGbk.js";import"./CategoricalChart-BmXx5Csf.js";import"./CartesianAxis-Bl-VEB1k.js";import"./tags-1ets24TJ.js";import"./Layer-BiZ52Bcs.js";import"./Text-avaXX_eO.js";import"./ZIndexLayer-DkCKluOn.js";import"./Label-Dq7RYP-P.js";import"./types-Cm_FJQL_.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getRadiusAndStrokeWidthFromDot-BeOMHC_j.js";import"./Curve-PbBjn3nF.js";import"./step-POVQIkmF.js";import"./path-BBMZd4YL.js";import"./useAnimationId-BqCcgd1u.js";import"./dataEntryStyles-DefNvLNy.js";import"./ActivePoints-B_iBUcLG.js";import"./Dot-B4CN4eaU.js";import"./activeStyles-D7MF3caF.js";import"./Symbols-DbJt5h_4.js";import"./symbol-DDbwp39S.js";import"./ErrorBarContext-BJndqQb5.js";import"./SetGraphicalItem-CroY5ty6.js";import"./ActiveShapeUtils-wgwY1PVx.js";import"./useEffectiveDataKey-Bwe9h3Y1.js";import"./CartesianScaleHelper-C9Oze4oB.js";const de={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},ge=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
