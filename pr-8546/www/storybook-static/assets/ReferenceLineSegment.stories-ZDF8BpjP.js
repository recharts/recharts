import{R as e}from"./iframe-ANRnBaYR.js";import{R as i}from"./zIndexSlice-ChdA3aSo.js";import{C as n}from"./ComposedChart-BhDjmFYx.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-Db-uZhxA.js";import{X as s}from"./XAxis-CeD-tB99.js";import{Y as c}from"./YAxis-DR0J9MPu.js";import{L as d}from"./Line-CiEqzuAn.js";import{R as g}from"./ReferenceLine-DsywdIGs.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BA9EaGCA.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-DXAOHN4q.js";import"./index-BEGqseJB.js";import"./index-dxytBu9A.js";import"./RechartsWrapper-Bc_dFFQY.js";import"./axisSelectors-Dg0s-4bx.js";import"./polarAxisSelectors-CdfCJQGz.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-C9c-wZ-h.js";import"./index-BXhBpTWg.js";import"./renderedTicksSlice-DwghwoUa.js";import"./index-8wH0eHaf.js";import"./fillDefinitions-RlEYvLAc.js";import"./CartesianChart-BO8PDuvi.js";import"./chartDataContext-B_lwsAvo.js";import"./CategoricalChart-NoOmZ4ec.js";import"./CartesianAxis-5At60L9g.js";import"./tags-1ets24TJ.js";import"./Layer-G4ZqHH_B.js";import"./Text-DokwjaV-.js";import"./ZIndexLayer-BuFVHUgU.js";import"./Label-CtkxQCuc.js";import"./types-BfKFHdU-.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getRadiusAndStrokeWidthFromDot-YhLdjZTb.js";import"./Curve-Bbrqb1Gf.js";import"./step-9VfKXfnn.js";import"./path-BBMZd4YL.js";import"./useAnimationId-VTG1T1Wg.js";import"./dataEntryStyles-Bn9Vh9TW.js";import"./ActivePoints-DMEgcQmI.js";import"./Dot-3ufUc1co.js";import"./activeStyles-DmA3TvNk.js";import"./Symbols-C0_AD36Q.js";import"./symbol-DcHmrwTI.js";import"./ErrorBarContext-ECi1ZQ5H.js";import"./SetGraphicalItem-hLnk-UkY.js";import"./ActiveShapeUtils-CCy27k09.js";import"./useEffectiveDataKey-DaZDRnKh.js";import"./CartesianScaleHelper-C9Oze4oB.js";const de={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},ge=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
