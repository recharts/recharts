import{R as e}from"./iframe-DuAyNm1K.js";import{R as i}from"./zIndexSlice-CP3MoM8z.js";import{C as n}from"./ComposedChart-DlOWasSJ.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-Sgw82Br2.js";import{X as s}from"./XAxis-kMitdb1l.js";import{Y as c}from"./YAxis-GPUYRCsh.js";import{L as d}from"./Line-DDZxqU0L.js";import{R as g}from"./ReferenceLine-DavWzQl4.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Bue2f2x6.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-CbSrJKB6.js";import"./index-Bfzqe5_n.js";import"./index-CjyYuz9O.js";import"./RechartsWrapper-Zuxoc6d3.js";import"./axisSelectors-DHwWGFIi.js";import"./polarAxisSelectors-JJSreeeT.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BbstxesM.js";import"./index-DD3dXyjw.js";import"./renderedTicksSlice-DmniwXw5.js";import"./index-DRUKo1Q8.js";import"./fillDefinitions-C26FTl7v.js";import"./CartesianChart-DDrZ6voJ.js";import"./chartDataContext-DlQfdss8.js";import"./CategoricalChart-ZWKITlFJ.js";import"./CartesianAxis-B6BKAtZn.js";import"./tags-1ets24TJ.js";import"./Layer-BUidkAQR.js";import"./Text-B81yGJgP.js";import"./ZIndexLayer-opH3zh86.js";import"./Label-BG0sEBzK.js";import"./types-iLWepYkm.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getRadiusAndStrokeWidthFromDot-BsyvVc7D.js";import"./Curve-Cd7w8_kJ.js";import"./step-J-OG9z_U.js";import"./path-BBMZd4YL.js";import"./useAnimationId-Bf4GC6Sw.js";import"./dataEntryStyles-DRuUEw6j.js";import"./ActivePoints-CpJ5IqZ5.js";import"./Dot-Qe1qTRcr.js";import"./activeStyles-oWhuhsAj.js";import"./Symbols-Cps6XVdX.js";import"./symbol-CqlaZ00T.js";import"./ErrorBarContext-Ca_vrW_J.js";import"./SetGraphicalItem-DFvWloCj.js";import"./ActiveShapeUtils-D8CR-iv2.js";import"./useEffectiveDataKey-Bl2BtARS.js";import"./CartesianScaleHelper-C9Oze4oB.js";const de={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},ge=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
