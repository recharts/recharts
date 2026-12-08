import{R as e}from"./iframe-CvifQDQa.js";import{R as i}from"./zIndexSlice-74eU9NoM.js";import{C as n}from"./ComposedChart-B05SXfSm.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-B0siIEhN.js";import{X as s}from"./XAxis-oUSHurYG.js";import{Y as c}from"./YAxis-CJaX5UL8.js";import{L as d}from"./Line-OgwabYku.js";import{R as g}from"./ReferenceLine-i6HutHyY.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DvPHE4d3.js";import"./get-DleaNqK5.js";import"./redux-toolkit.esm-E3yut_6-.js";import"./index-CMpQ1vlw.js";import"./index-CrPCct7N.js";import"./RechartsWrapper-BsWbf1kN.js";import"./axisSelectors-DIsV9_Vo.js";import"./polarAxisSelectors-sRSZFFXk.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-Dp9n7DnG.js";import"./index-CB9zcqbk.js";import"./renderedTicksSlice-BfJFkb10.js";import"./index-BaZE-q13.js";import"./fillDefinitions-DYDI8_8a.js";import"./CartesianChart-BS1sWc5K.js";import"./chartDataContext-D61CwNQ4.js";import"./CategoricalChart-nDgxYejw.js";import"./CartesianAxis-D0RV0HdP.js";import"./Layer-C6rakRxB.js";import"./Text-g59fmG5K.js";import"./ZIndexLayer-B5w1Wv10.js";import"./Label-BF_MPhc4.js";import"./types-BDNY6RKp.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getRadiusAndStrokeWidthFromDot-DOR7qPOM.js";import"./Curve-BEPOSM9I.js";import"./step-CebboFBM.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-wbIrS5Yx.js";import"./useAnimationId-BBxDrCxb.js";import"./dataEntryStyles-CxuIHReC.js";import"./ActivePoints-K1d_AK54.js";import"./Dot-DAQ6mSBh.js";import"./activeStyles-DGNWfWbg.js";import"./Symbols-CulKfJwl.js";import"./symbol-DmU1Aifd.js";import"./ErrorBarContext-DdNKW845.js";import"./SetGraphicalItem-DAg0iXRd.js";import"./ActiveShapeUtils-CloLlVOZ.js";import"./useEffectiveDataKey-Bgmku48_.js";import"./CartesianScaleHelper-C9Oze4oB.js";const de={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},ge=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
