import{R as e}from"./iframe--DsuA8we.js";import{R as i}from"./zIndexSlice-DeolDbkW.js";import{C as n}from"./ComposedChart-BB8t0mTk.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-MSLWwJh3.js";import{X as s}from"./XAxis-DilDC2VP.js";import{Y as c}from"./YAxis-CmM42ySO.js";import{L as d}from"./Line-yWg_tUoA.js";import{R as g}from"./ReferenceLine-BraRdjzn.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DgPBpJdW.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-DgHeTGfL.js";import"./index-boW6wX-Y.js";import"./index-79AMz95e.js";import"./RechartsWrapper-7T6Xpqqi.js";import"./axisSelectors-CimkkmBG.js";import"./polarAxisSelectors-DX3x5WXm.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-B6DmXYlu.js";import"./index-B7Vr9s4s.js";import"./index-BECvgV1W.js";import"./renderedTicksSlice-Dfv3guMu.js";import"./index-2k5LRUgi.js";import"./fillDefinitions-BchCuhew.js";import"./CartesianChart-BRBgJiGX.js";import"./chartDataContext-CKGo_OJS.js";import"./CategoricalChart-BbTzq1A3.js";import"./CartesianAxis-BjT8yFxZ.js";import"./Layer-u2pcuxJ9.js";import"./Text-BGnsH_xF.js";import"./ZIndexLayer-BjJzFe0F.js";import"./Label-ec-Tk8zz.js";import"./types-CF4tD60p.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getRadiusAndStrokeWidthFromDot-bXBt6N62.js";import"./Curve-BddwsN1z.js";import"./step-DIw5QiRL.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-XiW9nHiI.js";import"./useAnimationId-DkDYWFs9.js";import"./dataEntryStyles-BKY6Vc7I.js";import"./ActivePoints-B2Zg8g0D.js";import"./Dot-DvF-Nqyf.js";import"./activeStyles-qj3xyEPJ.js";import"./Symbols-qlOYPnZ6.js";import"./symbol-BiEVTujK.js";import"./ErrorBarContext-ClNoicVr.js";import"./SetGraphicalItem-BqREqaJc.js";import"./ActiveShapeUtils-CcAlL5K0.js";import"./useEffectiveDataKey-Bgutl-q6.js";import"./CartesianScaleHelper-C9Oze4oB.js";const de={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},ge=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
