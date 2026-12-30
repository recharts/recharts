import{R as e}from"./iframe-DY8fbp2p.js";import{R as i}from"./zIndexSlice-CHr80L-O.js";import{C as n}from"./ComposedChart-BuxMX021.js";import{p}from"./Page-Cj8EiXz7.js";import{C as a}from"./CartesianGrid-B7CLdd8O.js";import{X as s}from"./XAxis-D2_r9PW1.js";import{Y as c}from"./YAxis-BDw0UiMt.js";import{L as d}from"./Line-479r67oM.js";import{R as g}from"./ReferenceLine-BCYzn2Sw.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-B4imLoeP.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-jQWXNEll.js";import"./index-DrchQ3Ny.js";import"./index-BRw1wiJR.js";import"./RechartsWrapper-Lok6rbgj.js";import"./axisSelectors-CccJIVkF.js";import"./viewport-CD191nBs.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-B0PfQ5ya.js";import"./index-B4lwobCe.js";import"./renderedTicksSlice-DJsKl0vq.js";import"./index-BFSlP9mQ.js";import"./fillDefinitions-B9ovOBWo.js";import"./CartesianChart-DVXcnvQw.js";import"./chartDataContext-Cs8YbyjY.js";import"./CategoricalChart-g0Lqq3jv.js";import"./getTicks-CDKheLE7.js";import"./Text-D8iXiSaA.js";import"./ZIndexLayer-BJL6Zq96.js";import"./CartesianAxis-DyyeKNrF.js";import"./tags-1ets24TJ.js";import"./Layer-CAatq6FV.js";import"./Label-Bvf4uzog.js";import"./types-DVDMjIIY.js";import"./zoomAnimationRegistry-4vcW5GDL.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./Curve-D6N2FYXS.js";import"./step-BMoQwwm5.js";import"./path-BBMZd4YL.js";import"./useAnimationId-BoOnU-aw.js";import"./dataEntryStyles-CP6MVNAk.js";import"./ActivePoints-7LwRdVYY.js";import"./Dot-FjBQOG-p.js";import"./Symbols-BUDBuxAH.js";import"./symbol-pD_qpC3d.js";import"./activeStyles-D0Trzsa_.js";import"./ErrorBarContext-DgOOTSXt.js";import"./SetGraphicalItem-CtG_j8Lq.js";import"./useIsDotOffScreen-DvzRMTAu.js";import"./ActiveShapeUtils-BuHVAYpD.js";import"./useEffectiveDataKey-BRNQHpBa.js";import"./CartesianScaleHelper-C9Oze4oB.js";const he={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:p,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(a,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},le=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
