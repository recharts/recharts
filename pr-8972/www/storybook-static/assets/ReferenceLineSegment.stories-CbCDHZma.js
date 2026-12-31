import{R as e}from"./iframe-CuNSiuYt.js";import{R as i}from"./zIndexSlice-Cc7xggiV.js";import{C as n}from"./ComposedChart-CKKqLtIA.js";import{p}from"./Page-Cj8EiXz7.js";import{C as a}from"./CartesianGrid-B4vrAzFj.js";import{X as s}from"./XAxis-COz_3JiT.js";import{Y as c}from"./YAxis-BZkq0ljo.js";import{L as d}from"./Line-BKzFi3ba.js";import{R as g}from"./ReferenceLine-ClYo0hrK.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-C9MEJZTJ.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-YkPLmGyQ.js";import"./index-DpSgKF8g.js";import"./index-D1uoICac.js";import"./RechartsWrapper-C_ZEtyMR.js";import"./axisSelectors-BqyPZ_B5.js";import"./viewport-uVLi2Now.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-C3WnY3HV.js";import"./index-9PdHD_QD.js";import"./renderedTicksSlice-BrukPISm.js";import"./index-0jC2nm-o.js";import"./fillDefinitions-CQ8G3OJb.js";import"./CartesianChart-MPXcqJ1y.js";import"./chartDataContext-ADO8M4Mx.js";import"./CategoricalChart-DSD3K0Mv.js";import"./getTicks-DywpXqrP.js";import"./Text-DFWz2ifN.js";import"./ZIndexLayer-KUGrHpSc.js";import"./CartesianAxis-982ujUMh.js";import"./tags-1ets24TJ.js";import"./Layer-AHpcJDok.js";import"./Label-DC2hEzNi.js";import"./types-D_ggksNf.js";import"./zoomAnimationRegistry-DNBrsMIi.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./Curve-CyVOutF4.js";import"./step-Cu5HHFAw.js";import"./path-BBMZd4YL.js";import"./useAnimationId-CMqlFmYP.js";import"./dataEntryStyles-CytFVv5c.js";import"./ActivePoints-DFfRcxCR.js";import"./Dot-CJvph6ta.js";import"./Symbols-B6nhh0zp.js";import"./symbol-D8GUTbHh.js";import"./activeStyles-DMv41OrZ.js";import"./ErrorBarContext-B9SAivO4.js";import"./SetGraphicalItem-DEFY0Z6Q.js";import"./useIsDotOffScreen-BtXqGePo.js";import"./ActiveShapeUtils-CTbaohPi.js";import"./useEffectiveDataKey-CzoCNsW1.js";import"./CartesianScaleHelper-C9Oze4oB.js";const he={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:p,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(a,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},le=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
