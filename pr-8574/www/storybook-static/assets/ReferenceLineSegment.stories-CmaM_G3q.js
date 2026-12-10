import{R as e}from"./iframe-w9uUcoNk.js";import{R as i}from"./zIndexSlice-UMGhMU1y.js";import{C as n}from"./ComposedChart-DYvrn4-x.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-DE5Io0SD.js";import{X as s}from"./XAxis-DrqBYEFb.js";import{Y as c}from"./YAxis-3Bp_p2j-.js";import{L as d}from"./Line-C3HL-hTk.js";import{R as g}from"./ReferenceLine-CRgJMAFE.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BO6DRmFD.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm--0GDSADe.js";import"./index-B4KylwHn.js";import"./index-DRTo_VhI.js";import"./RechartsWrapper-I8DBOn1k.js";import"./axisSelectors-CrWcjGnA.js";import"./polarAxisSelectors-CCbDytFC.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CY7fEEMt.js";import"./index-DOCQc40c.js";import"./renderedTicksSlice-B_N4tGjj.js";import"./index-CzvtJJxi.js";import"./fillDefinitions-CZ-PqotW.js";import"./CartesianChart-DdhGzr2z.js";import"./chartDataContext-BlBgw-tK.js";import"./CategoricalChart-DFq0i0FX.js";import"./CartesianAxis-i5K-rFLi.js";import"./tags-1ets24TJ.js";import"./Layer-CWCH9YSe.js";import"./Text-DY3fR77E.js";import"./ZIndexLayer-Cf9xMtBD.js";import"./Label-OnY-iEki.js";import"./types-5fzqhFQ4.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getRadiusAndStrokeWidthFromDot-BxxS9thP.js";import"./Curve-BcloGtXr.js";import"./step-TimuL32p.js";import"./path-BBMZd4YL.js";import"./useAnimationId-AW786eAu.js";import"./dataEntryStyles-maROXGfp.js";import"./ActivePoints-9_bHzaYp.js";import"./Dot-CvO78gQA.js";import"./activeStyles-DyUPmDkI.js";import"./Symbols-05L-YrEg.js";import"./symbol-D3_668z4.js";import"./ErrorBarContext-DxvRMKO7.js";import"./SetGraphicalItem-BMQyT1Sl.js";import"./ActiveShapeUtils-BsTYqOFc.js";import"./useEffectiveDataKey-UdvR7d2R.js";import"./CartesianScaleHelper-C9Oze4oB.js";const de={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},ge=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
