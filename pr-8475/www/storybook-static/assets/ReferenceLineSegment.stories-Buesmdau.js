import{R as e}from"./iframe-C-rkHSNG.js";import{R as i}from"./zIndexSlice-C0uhX5X3.js";import{C as n}from"./ComposedChart-BgVG8jh4.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-DG3xsP-0.js";import{X as s}from"./XAxis-D5g9-wFc.js";import{Y as c}from"./YAxis-DJmsssk1.js";import{L as d}from"./Line-CHAzuVil.js";import{R as g}from"./ReferenceLine-Btbvhd0T.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-pRXkyr8-.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-DdlZuRlH.js";import"./index-B_ciz8ca.js";import"./index-DDvfF1eZ.js";import"./RechartsWrapper-IfbJs7ei.js";import"./axisSelectors-D_M7O9nA.js";import"./polarAxisSelectors-wQ4sXOrN.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DJGtw0c3.js";import"./index-Dz8kH4L6.js";import"./index-4HzP58Yk.js";import"./renderedTicksSlice-C7vb8IB5.js";import"./index-D-7-FjpG.js";import"./fillDefinitions-CmzII_yn.js";import"./CartesianChart-CoBRLJ9N.js";import"./chartDataContext-BxWoZgLL.js";import"./CategoricalChart-CsQSlAS_.js";import"./CartesianAxis-DW0t_9NS.js";import"./Layer-DTGZxjrM.js";import"./Text-BvbeztGN.js";import"./ZIndexLayer-BmB6a_lv.js";import"./Label-D_1pfrMh.js";import"./types-BVLh6r84.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./getRadiusAndStrokeWidthFromDot-CvmI36zY.js";import"./Curve-CiECqlKB.js";import"./step-BXknQvVS.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-CQM63W_5.js";import"./dataEntryStyles-CnhXm-Tk.js";import"./ActivePoints-BFlL5srP.js";import"./Dot-CiJmC0NG.js";import"./activeStyles-BHE4nD3d.js";import"./useAnimationId-DJmYVfYg.js";import"./Symbols-DfVHXw67.js";import"./symbol-paEqajQH.js";import"./ErrorBarContext-D7R4dZof.js";import"./SetGraphicalItem-Dmt0vMo-.js";import"./ActiveShapeUtils-DQSFEHz7.js";import"./useEffectiveDataKey-CKBwE42x.js";import"./CartesianScaleHelper-C9Oze4oB.js";const ge={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},fe=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
