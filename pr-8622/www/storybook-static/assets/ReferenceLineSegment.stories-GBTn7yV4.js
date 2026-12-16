import{R as e}from"./iframe-C8WzLcL-.js";import{R as i}from"./zIndexSlice-Bi3YIPUw.js";import{C as n}from"./ComposedChart-D8jSx7oK.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-Dk694gdp.js";import{X as s}from"./XAxis-BfPi4vDZ.js";import{Y as c}from"./YAxis-CsspcPYt.js";import{L as d}from"./Line-sOl4RooF.js";import{R as g}from"./ReferenceLine-Cbk-HXTN.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-OfTJDugL.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-h9QZuGwu.js";import"./index-C1GVWbHL.js";import"./index-C44M9mNB.js";import"./RechartsWrapper-CyWDYFc3.js";import"./axisSelectors-CYGUEtF-.js";import"./polarAxisSelectors-DUzTCmfg.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BOEw3_g-.js";import"./index-Bse_8bc5.js";import"./renderedTicksSlice-DnJAWOGi.js";import"./index-CV6zTzNI.js";import"./fillDefinitions-BOfLsW5H.js";import"./CartesianChart-BUZ4UiGb.js";import"./chartDataContext-B4KdTtal.js";import"./CategoricalChart-Bsbsh5q7.js";import"./CartesianAxis-dwzG4X9-.js";import"./tags-1ets24TJ.js";import"./Layer-CWrj9N4-.js";import"./Text-CcOKgK42.js";import"./ZIndexLayer-BtFBmlxY.js";import"./Label-BW7OeOik.js";import"./types-Dka_elXD.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getRadiusAndStrokeWidthFromDot-BOxSj4mj.js";import"./Curve-DLvDaZW2.js";import"./step-CPJg15Rk.js";import"./path-BBMZd4YL.js";import"./useAnimationId-BZT5DK83.js";import"./dataEntryStyles-CyDt4jHV.js";import"./ActivePoints-Dw6pfexp.js";import"./Dot-CkTegHCm.js";import"./activeStyles-BV0d9NUc.js";import"./Symbols-CW_hReEf.js";import"./symbol-BHGaigaq.js";import"./ErrorBarContext-CIpcSVVB.js";import"./SetGraphicalItem-0IC_yqP0.js";import"./ActiveShapeUtils-Ta8sS03S.js";import"./useEffectiveDataKey-mjrY4sxR.js";import"./CartesianScaleHelper-C9Oze4oB.js";const de={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},ge=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
