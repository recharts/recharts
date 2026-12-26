import{R as e}from"./iframe-B_T8oiap.js";import{R as i}from"./zIndexSlice-Cy51zyhH.js";import{C as n}from"./ComposedChart-DFQasZck.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-OvzKXnHH.js";import{X as s}from"./XAxis-CI0scMAn.js";import{Y as c}from"./YAxis-BF7lj1V_.js";import{L as d}from"./Line-DLeinRib.js";import{R as g}from"./ReferenceLine-D9opeDow.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-5JyEowAG.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-BTn8A5Ow.js";import"./index-Ds1L3icu.js";import"./index-DSyMctSv.js";import"./RechartsWrapper-DqM8jpqb.js";import"./axisSelectors-DtdxGdo6.js";import"./polarAxisSelectors-BNFU40U4.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BQ2I9uWl.js";import"./index-BZqANZam.js";import"./renderedTicksSlice-4WQ_SjJJ.js";import"./index-DpEyy-uS.js";import"./fillDefinitions-9HCqSvbr.js";import"./CartesianChart-DKJsM8RO.js";import"./chartDataContext-irrMg7K6.js";import"./CategoricalChart-CjYPGDut.js";import"./CartesianAxis-C0mhQSHX.js";import"./tags-1ets24TJ.js";import"./Layer-Beb9BqRQ.js";import"./Text-DpWcIPGL.js";import"./ZIndexLayer-DtTSTPym.js";import"./Label-Dy4mTb6g.js";import"./types-DRV8myEZ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./Curve-B5s91Vh3.js";import"./step-BmiPDFOy.js";import"./path-BBMZd4YL.js";import"./useAnimationId-B6XmN604.js";import"./dataEntryStyles-DTUFyOWQ.js";import"./ActivePoints-Bz1b0uV4.js";import"./Dot-fKixnhvk.js";import"./Symbols-Ga-fGo6S.js";import"./symbol-DjzGOr6K.js";import"./activeStyles-Da8bm1yp.js";import"./ErrorBarContext-BkvMHWYA.js";import"./SetGraphicalItem-DjjVh0Lw.js";import"./useIsDotOffScreen-j97FCFZB.js";import"./ActiveShapeUtils-DrF1q3pd.js";import"./useEffectiveDataKey-BcGwRxK3.js";import"./CartesianScaleHelper-C9Oze4oB.js";const ge={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},fe=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
