import{R as e}from"./iframe-Cn0vt1m3.js";import{R as i}from"./zIndexSlice-DZycfDml.js";import{C as n}from"./ComposedChart-BP06Wg4b.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-wjt6PYc7.js";import{X as s}from"./XAxis-B5BiyGuM.js";import{Y as c}from"./YAxis-aXZHi1Pq.js";import{L as d}from"./Line-DXFZ6OHO.js";import{R as g}from"./ReferenceLine-B6F3y9f6.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-dUStidEe.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-COYrQXF9.js";import"./index-CusiHegt.js";import"./index-CeW_Gknz.js";import"./RechartsWrapper-gwNtRx_I.js";import"./axisSelectors-65H2gooO.js";import"./polarAxisSelectors-DYEDFUf0.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BIDRZzDc.js";import"./index-GHTaOY3Z.js";import"./renderedTicksSlice-lTq10NaO.js";import"./index-Dp7ni2L9.js";import"./fillDefinitions-BEO1cjho.js";import"./CartesianChart-lCiuNe6I.js";import"./chartDataContext-Co5rFxFi.js";import"./CategoricalChart-ZBA_mHXT.js";import"./CartesianAxis-BxP4Xmaa.js";import"./tags-1ets24TJ.js";import"./Layer-BLuxwF41.js";import"./Text-5cqgW5Nx.js";import"./ZIndexLayer-KExQuciy.js";import"./Label-DERbsxdd.js";import"./types-DnHpXXGJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getRadiusAndStrokeWidthFromDot-lrdTY94e.js";import"./Curve-Cmb6QCEW.js";import"./step-Fu5OgL-J.js";import"./path-BBMZd4YL.js";import"./useAnimationId-D30qqIiV.js";import"./dataEntryStyles-BOnsA8Kt.js";import"./ActivePoints-C-U4cHnH.js";import"./Dot-CZ_nk1gj.js";import"./activeStyles-BDo0woUc.js";import"./Symbols-BzbQ9c_7.js";import"./symbol-CQdnrPfH.js";import"./ErrorBarContext-CqUgqN4j.js";import"./SetGraphicalItem-BIGswzdD.js";import"./ActiveShapeUtils-DuakjDBC.js";import"./useEffectiveDataKey-D2ejUlrr.js";import"./CartesianScaleHelper-C9Oze4oB.js";const de={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},ge=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
