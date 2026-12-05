import{R as e}from"./iframe-DzthBYZt.js";import{R as i}from"./zIndexSlice-BEpJov5u.js";import{C as n}from"./ComposedChart-CZ2oEr3X.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-BJy-bxuW.js";import{X as s}from"./XAxis-C5h9vJdy.js";import{Y as c}from"./YAxis-Bnw6z-9p.js";import{L as d}from"./Line-CjmMpktq.js";import{R as g}from"./ReferenceLine-DOJsok8w.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DEfT8M9a.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-BoAbQbWW.js";import"./index-U0l50YLF.js";import"./index-nwW05rAR.js";import"./RechartsWrapper-L3CfS_7R.js";import"./axisSelectors-kXjGN2da.js";import"./polarAxisSelectors-B5W6divV.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-YqNElM9u.js";import"./index-CHKmP4QD.js";import"./index-t71xcHn0.js";import"./renderedTicksSlice-CuyLe65h.js";import"./index-C54fTeh5.js";import"./fillDefinitions-DnYplCGu.js";import"./CartesianChart-1MCK8zFq.js";import"./chartDataContext-iCkPeVZm.js";import"./CategoricalChart-Cu4Sg0AW.js";import"./CartesianAxis-Dxt3Zv5Q.js";import"./Layer-BDfba7Jl.js";import"./Text-pChCL-5H.js";import"./ZIndexLayer-9IUZRBY8.js";import"./Label-OzVVxp-9.js";import"./types-BR4bX9PV.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./getRadiusAndStrokeWidthFromDot-BMfctWBY.js";import"./Curve-B6xuPN7L.js";import"./step-hgT-7iLg.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-uP-bc0gK.js";import"./dataEntryStyles-BRNI2Jq9.js";import"./ActivePoints-DJ--Rf80.js";import"./Dot-lrdoeUaX.js";import"./activeStyles-DXuYBkWN.js";import"./useAnimationId-B8S2grig.js";import"./Symbols-Dj-3AmvY.js";import"./symbol-dqbUL8g-.js";import"./ErrorBarContext-CoIu-NXk.js";import"./SetGraphicalItem-CKV0fRzz.js";import"./ActiveShapeUtils-CikYXIG_.js";import"./useEffectiveDataKey-CR5Up-rh.js";import"./CartesianScaleHelper-C9Oze4oB.js";const ge={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},fe=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
