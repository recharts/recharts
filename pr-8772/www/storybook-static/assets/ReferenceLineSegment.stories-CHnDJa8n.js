import{R as e}from"./iframe-DTjqbfyA.js";import{R as i}from"./zIndexSlice-DZ3R_LFj.js";import{C as n}from"./ComposedChart-CXy6LgTH.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-ByYST42g.js";import{X as s}from"./XAxis-BU1--wtX.js";import{Y as c}from"./YAxis-YvFBlW73.js";import{L as d}from"./Line-BRT0hfz3.js";import{R as g}from"./ReferenceLine-BwmMpESk.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-B0kn444V.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-BH7Cg4qa.js";import"./index-LDx_8Z0R.js";import"./index-6jtCpV-g.js";import"./RechartsWrapper-3eP4JisM.js";import"./axisSelectors-Dk16JoTW.js";import"./polarAxisSelectors-CDlYddKv.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-BFECewlX.js";import"./index-s3Uo_vET.js";import"./renderedTicksSlice-BZcDGLcD.js";import"./index-cnCypJ2L.js";import"./fillDefinitions-CB0O3QAb.js";import"./CartesianChart-m4MM6kC5.js";import"./chartDataContext-CX0QsHdX.js";import"./CategoricalChart-Oi41I6IO.js";import"./CartesianAxis-h6iFNRUb.js";import"./tags-1ets24TJ.js";import"./Layer-BqqumU-m.js";import"./Text-C61NOu7J.js";import"./ZIndexLayer-BWiT4ygf.js";import"./Label-Co_kfbHj.js";import"./types-C8YB3Rw_.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./useIsDotOffScreen-Bxfr1t-Z.js";import"./zoomAnimationRegistry-CiYuMdZM.js";import"./dataEntryStyles-BRXz9x4l.js";import"./Curve-Dgv1bkmk.js";import"./step-CYRWapox.js";import"./path-BBMZd4YL.js";import"./useAnimationId-RRJHIbsh.js";import"./ActivePoints-DJU1iW-Z.js";import"./Dot-LPo-KV_X.js";import"./Symbols-Bvj98sZn.js";import"./symbol-BBpHRDU9.js";import"./activeStyles-BiUWHHiL.js";import"./ErrorBarContext-aVJ3-1Fv.js";import"./SetGraphicalItem-DDLdYaEN.js";import"./ActiveShapeUtils-BSswNh50.js";import"./useEffectiveDataKey-DFq44zXE.js";import"./CartesianScaleHelper-C9Oze4oB.js";const ge={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},fe=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
