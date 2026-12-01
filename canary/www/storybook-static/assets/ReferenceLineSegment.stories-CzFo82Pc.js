import{R as e}from"./iframe-_edrTKo7.js";import{R as i}from"./zIndexSlice-CY3VzQSB.js";import{C as n}from"./ComposedChart-YTq9XGV_.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-BWKX9rjc.js";import{X as s}from"./XAxis-BzyJJJcB.js";import{Y as c}from"./YAxis-DevdFCaj.js";import{L as d}from"./Line-Ds9T5NA9.js";import{R as g}from"./ReferenceLine-Vm9xwVS8.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-D5wU5R1X.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-DG8fPjoI.js";import"./index-CzOP-yrG.js";import"./index-SVtwDsGa.js";import"./RechartsWrapper-CWOoipnq.js";import"./axisSelectors-hL14Rc6a.js";import"./polarAxisSelectors-DX0nC5Da.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-CUcZ0OFm.js";import"./index-BiI984_a.js";import"./index-BSkVJan1.js";import"./renderedTicksSlice-Bgkkj0Eo.js";import"./index-DH32WBOU.js";import"./fillDefinitions-CqZrwjM2.js";import"./CartesianChart-BhARzeBg.js";import"./chartDataContext-DkP3BqKL.js";import"./CategoricalChart-V8psX928.js";import"./CartesianAxis-DdUgF-Fs.js";import"./Layer-DjLdTxe5.js";import"./Text-BVXPpqb-.js";import"./ZIndexLayer-DrZ_hTPq.js";import"./Label-C3gg6IX0.js";import"./types-CmeI-AS8.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./getRadiusAndStrokeWidthFromDot-Bfcsa0tj.js";import"./Curve-B9ZkGiZ2.js";import"./step-F0oGY-UO.js";import"./path-BBMZd4YL.js";import"./dataEntryStyles-Bdzhhwkz.js";import"./ActivePoints-R3dw3pQw.js";import"./Dot-DwvdcTfe.js";import"./activeStyles-gBpV9a92.js";import"./useAnimationId-BKW7o6wV.js";import"./Symbols-C0J6xNmi.js";import"./symbol-D2i6Ibgb.js";import"./ErrorBarContext-QQ7M9WvC.js";import"./SetGraphicalItem-DwS6UZko.js";import"./ActiveShapeUtils-BkFKfXEe.js";import"./useEffectiveDataKey-AoLjMwr0.js";import"./CartesianScaleHelper-C9Oze4oB.js";const de={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},ge=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
