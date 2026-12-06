import{R as e}from"./iframe-DpS3XIa1.js";import{R as i}from"./zIndexSlice-CrMGitA1.js";import{C as n}from"./ComposedChart-Crgjp8kS.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-B5RSduKQ.js";import{X as s}from"./XAxis-88bYRJpa.js";import{Y as c}from"./YAxis-v58ZWsUJ.js";import{L as d}from"./Line-CEMs191H.js";import{R as g}from"./ReferenceLine-D11oe0OB.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BhbWHPaF.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-NNXlac70.js";import"./index-DFre0jXn.js";import"./index-BbdNjvdy.js";import"./RechartsWrapper-BAzzZZIb.js";import"./axisSelectors-Cee0owg6.js";import"./polarAxisSelectors-e6PPOggB.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DVp9JGZG.js";import"./index-B_i1-b6d.js";import"./index-D2_0cV-w.js";import"./renderedTicksSlice-Cv3fL2TH.js";import"./index-DFEF8VO_.js";import"./fillDefinitions-DW4_678Z.js";import"./CartesianChart-DMBhZGun.js";import"./chartDataContext-sJ5cXnNz.js";import"./CategoricalChart-BiyYGMvu.js";import"./CartesianAxis-Cd6uIUQr.js";import"./Layer-BPBFMzVt.js";import"./Text-B1QuarAK.js";import"./ZIndexLayer-CJgu-2q3.js";import"./Label-COg6Zxy9.js";import"./types-CtU59SB9.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./getRadiusAndStrokeWidthFromDot-DEf3HBUl.js";import"./Curve-CHaleHdT.js";import"./step-ECtKkmmU.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-DCB8RM-f.js";import"./dataEntryStyles-BYtwgndr.js";import"./ActivePoints-B0heuRPB.js";import"./Dot-Co9_Ew48.js";import"./activeStyles-bzQP3HgQ.js";import"./useAnimationId-Cp5unSKh.js";import"./Symbols-qDn6m_8_.js";import"./symbol-D9LA9mZV.js";import"./ErrorBarContext-D1oFTrHl.js";import"./SetGraphicalItem-DqzeNQpX.js";import"./ActiveShapeUtils-CV1uIIrY.js";import"./useEffectiveDataKey-C4AlZnry.js";import"./CartesianScaleHelper-C9Oze4oB.js";const ge={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},fe=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
