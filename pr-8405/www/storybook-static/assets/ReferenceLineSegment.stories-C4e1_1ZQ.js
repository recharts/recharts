import{R as e}from"./iframe-B5gDZdJ6.js";import{R as i}from"./zIndexSlice-De0UEb4i.js";import{C as n}from"./ComposedChart-BnIIfWcD.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-CJVQt3KU.js";import{X as s}from"./XAxis-D9c6FkaK.js";import{Y as c}from"./YAxis-DbhgCXPt.js";import{L as d}from"./Line-CeaDQPSJ.js";import{R as g}from"./ReferenceLine-DqjkOpg2.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-JGlHDO4Q.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-BUdo2QxC.js";import"./index-Cvl1rCzQ.js";import"./index-_KTIbN_h.js";import"./RechartsWrapper-DmRWmWa4.js";import"./axisSelectors-PqraCkCz.js";import"./polarAxisSelectors-DwR4aeS8.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-CusdIQBF.js";import"./index-DxdHSYSM.js";import"./index-Bdfz6LW7.js";import"./renderedTicksSlice-ytPcz_9b.js";import"./index-B4BILKb8.js";import"./fillDefinitions-Bwl4qz_p.js";import"./CartesianChart-JbdPMehB.js";import"./chartDataContext-P8X1kP1S.js";import"./CategoricalChart-DPybnxpq.js";import"./CartesianAxis-0AMLv42x.js";import"./Layer-BmyQDs10.js";import"./Text-CHmMZPD5.js";import"./ZIndexLayer-D4cNCNlC.js";import"./Label-CvS1scfC.js";import"./types-CoQ-r3jI.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./getRadiusAndStrokeWidthFromDot-DFWe4ywb.js";import"./Curve-pR5eYFex.js";import"./step-FJqD-u-p.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-D9CWBFDf.js";import"./dataEntryStyles-BBiDz2Wp.js";import"./ActivePoints-NcEWc2IP.js";import"./Dot-xBXxGPnU.js";import"./activeStyles-BJXYNeHf.js";import"./useAnimationId-Bo8K4May.js";import"./Symbols-CD7OAcdg.js";import"./symbol-CNmvlEba.js";import"./ErrorBarContext-CmF6j8Fe.js";import"./SetGraphicalItem-DvG7pfje.js";import"./ActiveShapeUtils-xEZaao2I.js";import"./useEffectiveDataKey-NCvVgOOs.js";import"./CartesianScaleHelper-C9Oze4oB.js";const ge={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},fe=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
