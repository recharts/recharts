import{R as e}from"./iframe-CLjaqnAT.js";import{R as i}from"./zIndexSlice-Dra26Hz0.js";import{C as n}from"./ComposedChart-Ctl9Wm53.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-ByhoJkNC.js";import{X as s}from"./XAxis-fQnBjS6F.js";import{Y as c}from"./YAxis-B6ffazkQ.js";import{L as d}from"./Line-BjxGVe4h.js";import{R as g}from"./ReferenceLine-JjjDnXfh.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Lvi5Iykm.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-BYptY1BX.js";import"./index-DSqBgRR7.js";import"./index-BzMIk4bo.js";import"./RechartsWrapper-DbAl2Zkb.js";import"./axisSelectors-CbA1e5AV.js";import"./polarAxisSelectors-9gmyP701.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-B4bULup_.js";import"./index-DwXnB6pk.js";import"./index-Biy1PN88.js";import"./renderedTicksSlice-DmRXyKXb.js";import"./index-ZIgDt0Id.js";import"./fillDefinitions-B25O32J1.js";import"./CartesianChart-4zN_UbFc.js";import"./chartDataContext-wCGiV28k.js";import"./CategoricalChart-Cer-QsSV.js";import"./CartesianAxis-tyJfwNtV.js";import"./Layer-B7FeTkw6.js";import"./Text-Dur9aTzz.js";import"./ZIndexLayer-CeWgx6zC.js";import"./Label-BuiUWea9.js";import"./types-qiEr4_MB.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./getRadiusAndStrokeWidthFromDot-BuLtKiA0.js";import"./Curve-BhXiVv0R.js";import"./step-DTSnA1fx.js";import"./path-BBMZd4YL.js";import"./dataEntryStyles-CkzJm758.js";import"./ActivePoints-DjXDHGG0.js";import"./Dot-CR6xtcnf.js";import"./activeStyles-Cae7fMkT.js";import"./useAnimationId-ZyhEvp6G.js";import"./Symbols-XJvHSiku.js";import"./symbol-BUKB-QhU.js";import"./ErrorBarContext-DjPiDKP0.js";import"./SetGraphicalItem-98S_hhj_.js";import"./ActiveShapeUtils-CVq8VLLv.js";import"./useEffectiveDataKey-DItjP70_.js";import"./CartesianScaleHelper-C9Oze4oB.js";const de={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},ge=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
