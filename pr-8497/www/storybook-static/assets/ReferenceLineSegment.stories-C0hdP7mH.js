import{R as e}from"./iframe-CKMJOeJV.js";import{R as i}from"./zIndexSlice-BowowWZQ.js";import{C as n}from"./ComposedChart-C7dUHYeV.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-BxNwiexL.js";import{X as s}from"./XAxis-DNNvyAeu.js";import{Y as c}from"./YAxis-CRj7Y09B.js";import{L as d}from"./Line-CdBtn52O.js";import{R as g}from"./ReferenceLine-Djc2K3EE.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Cu5dNeQg.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-CRsnA5u2.js";import"./index-Ch2-qKbM.js";import"./index-CfHqqt8-.js";import"./RechartsWrapper-S6QvhnWJ.js";import"./axisSelectors-DVcHIbCr.js";import"./polarAxisSelectors-Diz4bXtK.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-W9YKZG52.js";import"./index-4JoHcLgc.js";import"./index-QUMGj96c.js";import"./renderedTicksSlice-8gNpRCZx.js";import"./index-CQ4de5om.js";import"./fillDefinitions-tNIqIIiM.js";import"./CartesianChart-B8lz9SED.js";import"./chartDataContext-unc28mDj.js";import"./CategoricalChart-Dg2KcAPX.js";import"./CartesianAxis-BnyZat7z.js";import"./Layer-4zao4VCJ.js";import"./Text-DqFQfrj8.js";import"./ZIndexLayer-BM_MvMEU.js";import"./Label-CLCn3YXH.js";import"./types-Bv-2UJcW.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getRadiusAndStrokeWidthFromDot-BUrZdoYM.js";import"./Curve-Dy83wjen.js";import"./step-Bgp__kIG.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-C4WgXsvk.js";import"./dataEntryStyles-MtPEmRD-.js";import"./ActivePoints-BV52Nj1f.js";import"./Dot-DRo6mmMO.js";import"./activeStyles-rRgCVYOI.js";import"./useAnimationId-DAgGIdW9.js";import"./Symbols-CAIctr_a.js";import"./symbol-DQG3O3V0.js";import"./ErrorBarContext-DHkYNe-U.js";import"./SetGraphicalItem-D6qtTAug.js";import"./ActiveShapeUtils-BbUn4DnO.js";import"./useEffectiveDataKey-Dsr2DoWu.js";import"./CartesianScaleHelper-C9Oze4oB.js";const de={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},ge=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
