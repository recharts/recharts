import{R as e}from"./iframe-Rj1JtEmh.js";import{R as i}from"./zIndexSlice-ceCWHOp9.js";import{C as n}from"./ComposedChart-DU2NyNHH.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-CaesbQsv.js";import{X as s}from"./XAxis-C6WOXkh0.js";import{Y as c}from"./YAxis-BPM5clmt.js";import{L as d}from"./Line-0pmcYTRJ.js";import{R as g}from"./ReferenceLine-BJNljwQe.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DOZkznpS.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-Dnvq8dJX.js";import"./index-DX97U3Aa.js";import"./index-QdHlB42V.js";import"./RechartsWrapper-qkW0YLbB.js";import"./axisSelectors-BtmZ5kQy.js";import"./polarAxisSelectors-DCdckXKh.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-BS9Da6Co.js";import"./index-BxyKiGOh.js";import"./index-CURfV8pF.js";import"./renderedTicksSlice-mhFboIBa.js";import"./index-DHhBJZGE.js";import"./fillDefinitions-DngMCX0i.js";import"./CartesianChart-BVynXdWy.js";import"./chartDataContext-p68pHrIM.js";import"./CategoricalChart-7mMy9zKA.js";import"./CartesianAxis-CHtTquIu.js";import"./Layer-BzsXRM-X.js";import"./Text-CPxqMXT_.js";import"./ZIndexLayer-CFoVvSyw.js";import"./Label-DbttauHL.js";import"./types-FRrvCNoX.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./getRadiusAndStrokeWidthFromDot-C-OL9Arh.js";import"./Curve-NKaU1si9.js";import"./step-BDcFsEei.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-BdJxTk47.js";import"./dataEntryStyles-CkvOOdG_.js";import"./ActivePoints-GhmLTZZG.js";import"./Dot-C3KfIWml.js";import"./activeStyles-DJG13_cb.js";import"./useAnimationId-R-Dec-Xv.js";import"./Symbols-BJMzmucG.js";import"./symbol-Tm5qnoWs.js";import"./ErrorBarContext-CC0kAHVZ.js";import"./SetGraphicalItem-CmlCQrHu.js";import"./ActiveShapeUtils-DOKoWIYH.js";import"./useEffectiveDataKey-DOiqxcZY.js";import"./CartesianScaleHelper-C9Oze4oB.js";const ge={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},fe=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
}`,...(m=(o=t.parameters)==null?void 0:o.docs)==null?void 0:m.source}}};export{t as Segment,fe as __namedExportsOrder,ge as default};
