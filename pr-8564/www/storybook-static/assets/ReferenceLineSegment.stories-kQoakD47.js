import{R as e}from"./iframe-D40O-wjr.js";import{R as i}from"./zIndexSlice-BhUcgJ6J.js";import{C as n}from"./ComposedChart-Bozf8Vjv.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-ltM11p_W.js";import{X as s}from"./XAxis-DLuchv_V.js";import{Y as c}from"./YAxis-CQHihiq2.js";import{L as d}from"./Line-DG01NDKD.js";import{R as g}from"./ReferenceLine-CL0gCslc.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CXgBZ3CW.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-BkF9H2FT.js";import"./index-Curkt-lX.js";import"./index-C9d8XSTY.js";import"./RechartsWrapper-BrfIaSOD.js";import"./axisSelectors-DlGrGC91.js";import"./polarAxisSelectors-B2oj8AA0.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-C6BliaPd.js";import"./index-3HBkT2WV.js";import"./renderedTicksSlice-CG-tNfIN.js";import"./index-C21tSE_O.js";import"./fillDefinitions-DVDd3l2T.js";import"./CartesianChart-rLdqA2vX.js";import"./chartDataContext-BKJG-f9w.js";import"./CategoricalChart-dO4V8qkQ.js";import"./CartesianAxis-DLyx57xM.js";import"./tags-1ets24TJ.js";import"./Layer-B1jguOSM.js";import"./Text-QPI2lbTJ.js";import"./ZIndexLayer-Dj1imSSw.js";import"./Label-DvSJ1MAe.js";import"./types-D4l3rQ64.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getRadiusAndStrokeWidthFromDot-Hs-h_RAD.js";import"./Curve-QQANoJor.js";import"./step-CdfEJACR.js";import"./path-BBMZd4YL.js";import"./useAnimationId-Bry2zIu8.js";import"./dataEntryStyles-Cyd_n6j_.js";import"./ActivePoints-C3zcWGxp.js";import"./Dot-CweAecLh.js";import"./activeStyles-CDAyN_jb.js";import"./Symbols-1Uepkjvq.js";import"./symbol-C6KzaWa9.js";import"./ErrorBarContext-Bo_UitSA.js";import"./SetGraphicalItem-Ca2afske.js";import"./ActiveShapeUtils-Jw_aQvyV.js";import"./useEffectiveDataKey-Bty1FuBK.js";import"./CartesianScaleHelper-C9Oze4oB.js";const de={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},ge=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
