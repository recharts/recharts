import{R as e}from"./iframe-raGBzh-L.js";import{R as i}from"./zIndexSlice-C0oaDPL-.js";import{C as n}from"./ComposedChart-C_idlUrj.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-CtZtJ5mg.js";import{X as s}from"./XAxis-BZFED1oo.js";import{Y as c}from"./YAxis-DfkVrK7k.js";import{L as d}from"./Line-CFrvKqRb.js";import{R as g}from"./ReferenceLine-BCpyYKKs.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CVI0auT5.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-DJTslpoD.js";import"./index-C1uzBziJ.js";import"./index-DggPupuN.js";import"./RechartsWrapper-BfN99Ne3.js";import"./axisSelectors-DgwfZSvj.js";import"./polarAxisSelectors-CIUYHwbg.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-S8zE0voS.js";import"./index-Dd6bDk-r.js";import"./index-DIbkuxWc.js";import"./renderedTicksSlice-BZWDYysB.js";import"./index-C6A7vynH.js";import"./fillDefinitions-C3F18-Zf.js";import"./CartesianChart-N4ReBtJN.js";import"./chartDataContext-CAtQJpk9.js";import"./CategoricalChart-B6XOMJ4S.js";import"./CartesianAxis-0gY6JpUI.js";import"./Layer-B6WQLcpY.js";import"./Text-DBKGdk38.js";import"./ZIndexLayer-BIVVcqlG.js";import"./Label-DVeepFzi.js";import"./types-H3-f9occ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getRadiusAndStrokeWidthFromDot-Bnb579Vd.js";import"./Curve-5UjMjcEZ.js";import"./step-B4sZsFry.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-DmMoi4P3.js";import"./useAnimationId-CTAeaSkg.js";import"./dataEntryStyles-pRq4IkFK.js";import"./ActivePoints-BFSefFwb.js";import"./Dot-C2hWz1hi.js";import"./activeStyles-BQ2lf2EC.js";import"./Symbols-D7kgcaqk.js";import"./symbol-C0j4LRFR.js";import"./ErrorBarContext-BskVPR9k.js";import"./SetGraphicalItem-ClJdS_Wd.js";import"./ActiveShapeUtils-DjHGBWEG.js";import"./useEffectiveDataKey-CXEZsUzz.js";import"./CartesianScaleHelper-C9Oze4oB.js";const de={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},ge=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
