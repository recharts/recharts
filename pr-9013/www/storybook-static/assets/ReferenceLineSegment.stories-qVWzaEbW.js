import{R as e}from"./iframe-wyeCW37-.js";import{R as i}from"./zIndexSlice-Cy_hmm_g.js";import{C as n}from"./ComposedChart-NdIeoYlA.js";import{p}from"./Page-Cj8EiXz7.js";import{C as a}from"./CartesianGrid-D-fKfn3R.js";import{X as s}from"./XAxis-BaCIBWuf.js";import{Y as c}from"./YAxis-COhrE0nA.js";import{L as d}from"./Line-AcUY0Qzn.js";import{R as g}from"./ReferenceLine-CZd_dw9A.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DL_EkvYk.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-BtR1lWhE.js";import"./index-BeBZtTbz.js";import"./index-DqcukBAV.js";import"./RechartsWrapper-Bui2_24A.js";import"./axisSelectors-DjFwaGto.js";import"./viewport-CayyG03-.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-FiB27ht_.js";import"./index-CNX64Nzp.js";import"./renderedTicksSlice-bZ132K_A.js";import"./index-0bgKAvgt.js";import"./fillDefinitions-B-vL0c32.js";import"./CartesianChart-BAX7ZQD9.js";import"./chartDataContext-F6EGdVaq.js";import"./CategoricalChart-B4oMoKcL.js";import"./getTicks-829hyBfr.js";import"./Text-Ch2CeeJ-.js";import"./ZIndexLayer-DOszyqQ5.js";import"./CartesianAxis-DAI-U96m.js";import"./tags-1ets24TJ.js";import"./Layer-Cl0xt6wk.js";import"./Label-DthcoK8y.js";import"./types-BhX68EiU.js";import"./zoomAnimationRegistry-BcpR06QC.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./Curve-CXlc44lv.js";import"./step-BqlNI7gv.js";import"./path-BBMZd4YL.js";import"./useAnimationId-BUP979hT.js";import"./dataEntryStyles-CpXOlxtx.js";import"./ActivePoints-Dc9hF1oV.js";import"./Dot-CQ_2bOzH.js";import"./Symbols-RnRHEGpR.js";import"./symbol-BRgGqg6j.js";import"./activeStyles-DcfukKw3.js";import"./ErrorBarContext-BC17PUOb.js";import"./SetGraphicalItem-jt_aafCP.js";import"./useIsDotOffScreen-DHNPJSRw.js";import"./ActiveShapeUtils-CxAChotH.js";import"./useEffectiveDataKey-BKYWJRUs.js";import"./CartesianScaleHelper-C9Oze4oB.js";const he={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:p,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(a,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},le=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
}`,...(m=(o=t.parameters)==null?void 0:o.docs)==null?void 0:m.source}}};export{t as Segment,le as __namedExportsOrder,he as default};
