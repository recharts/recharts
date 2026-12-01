import{R as e}from"./iframe-BDUySw3l.js";import{R as i}from"./zIndexSlice-C_7lh4Wg.js";import{C as n}from"./ComposedChart-jxQq1ouO.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-8bMMf-GT.js";import{X as s}from"./XAxis-CX-QUZ7Y.js";import{Y as c}from"./YAxis-7KxFopYN.js";import{L as d}from"./Line-BkKyCkxy.js";import{R as g}from"./ReferenceLine-D6PWv3AG.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-0ixHxf-H.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-Cuc3oFEO.js";import"./index-C3A0Hel3.js";import"./index-Bicijyr7.js";import"./RechartsWrapper-BKr-0e-0.js";import"./axisSelectors-CZ3mCvOT.js";import"./polarAxisSelectors-DPMdXmRJ.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-BjeBO0kv.js";import"./index-TfJUFk4G.js";import"./index-CdtIHqi9.js";import"./renderedTicksSlice-DbsvDVCB.js";import"./index-CZ831hkK.js";import"./fillDefinitions-DlgJFpTY.js";import"./CartesianChart-B_S3e74e.js";import"./chartDataContext-Ce1u7xqP.js";import"./CategoricalChart-Kvl-3GNt.js";import"./CartesianAxis-CVT2cKtG.js";import"./Layer-DX0__FGy.js";import"./Text-COP-V1xI.js";import"./ZIndexLayer-C9j5wzfP.js";import"./Label-Cewph50D.js";import"./types-BcKpTTNY.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./getRadiusAndStrokeWidthFromDot-BMinBdEQ.js";import"./Curve-BtBvSyLp.js";import"./step-D65avHj8.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-BTL3x1QF.js";import"./dataEntryStyles-Bn22RWUr.js";import"./ActivePoints-BqkDH-Mz.js";import"./Dot-CwcBIEHO.js";import"./activeStyles-BBA4_076.js";import"./useAnimationId-CowmPo_3.js";import"./Symbols-DzSUr-xx.js";import"./symbol-CUcg_d0w.js";import"./ErrorBarContext-BdXZMntr.js";import"./SetGraphicalItem-Dg2cDIj_.js";import"./ActiveShapeUtils-CYOwct-O.js";import"./useEffectiveDataKey-BAm2IhW-.js";import"./CartesianScaleHelper-C9Oze4oB.js";const ge={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},fe=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
