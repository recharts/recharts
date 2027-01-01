import{R as e}from"./iframe-szo8iWiu.js";import{R as i}from"./zIndexSlice-D68Rm5K2.js";import{C as n}from"./ComposedChart-DEz8nD_7.js";import{p}from"./Page-Cj8EiXz7.js";import{C as a}from"./CartesianGrid-CFPSUlsD.js";import{X as s}from"./XAxis-s9Z9qfBN.js";import{Y as c}from"./YAxis-BFLmruOn.js";import{L as d}from"./Line-DDpLnZSt.js";import{R as g}from"./ReferenceLine-BOrH8gyv.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-C72q_1Pc.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-0Wg9nWPZ.js";import"./index-BLRPsrqJ.js";import"./index-uo-cacWz.js";import"./RechartsWrapper-Bln7Vcgn.js";import"./axisSelectors-Cs9Hl2gg.js";import"./viewport-CvRhHQ9Q.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-DmwDcjxx.js";import"./index-CKCvb27o.js";import"./renderedTicksSlice-DudbI6FC.js";import"./index-BzNCdnFs.js";import"./fillDefinitions-GoLA9UzV.js";import"./CartesianChart-BIzRN9eB.js";import"./chartDataContext-4OXSMqPl.js";import"./CategoricalChart-CWnDII1r.js";import"./getTicks-D7VfjnId.js";import"./Text-BWtZ4f4D.js";import"./ZIndexLayer-CaX-YGj2.js";import"./CartesianAxis-zIfqkTrz.js";import"./tags-1ets24TJ.js";import"./Layer-mIhGLQCx.js";import"./Label-BA0ywvyG.js";import"./types-Do1RemAU.js";import"./zoomAnimationRegistry-Dq5BJzTA.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./Curve-BkHAZoyA.js";import"./step-Cd7zEN-7.js";import"./path-BBMZd4YL.js";import"./useAnimationId-CZ1Z_3aC.js";import"./dataEntryStyles-C1melq9y.js";import"./ActivePoints-PIlvW8qG.js";import"./Dot-ZBH063rb.js";import"./Symbols-BKyFmiDy.js";import"./symbol-D7tdgNBf.js";import"./activeStyles-CYy_R9Kv.js";import"./ErrorBarContext-BH5aeO7R.js";import"./SetGraphicalItem-D0-qqwYx.js";import"./useIsDotOffScreen-2A9uD7Rw.js";import"./ActiveShapeUtils-CsvrZRDg.js";import"./useEffectiveDataKey-BsRSUtUh.js";import"./CartesianScaleHelper-C9Oze4oB.js";const he={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:p,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(a,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},le=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
