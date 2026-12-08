import{R as e}from"./iframe-76lPRmCK.js";import{R as i}from"./zIndexSlice-78B4sQUk.js";import{C as n}from"./ComposedChart-BvDzi_ml.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-D0kej-eo.js";import{X as s}from"./XAxis-CeHWZIfR.js";import{Y as c}from"./YAxis-Dc0j_Cz4.js";import{L as d}from"./Line-CV2iYeRo.js";import{R as g}from"./ReferenceLine-S73jt5Vl.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BfyxItwW.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-yRU8SLY8.js";import"./index-B975qK5B.js";import"./index-BM6xXtsm.js";import"./RechartsWrapper-BrK-Aryd.js";import"./axisSelectors-BxITNBiW.js";import"./polarAxisSelectors-KWIFXb9n.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-CLUY1ETt.js";import"./index-BMsBarW3.js";import"./index-D-zUaDrn.js";import"./renderedTicksSlice-75xhJAcv.js";import"./index-n2xnZ2a-.js";import"./fillDefinitions-BTZ0tgSM.js";import"./CartesianChart-armW5EbT.js";import"./chartDataContext-VntjW93M.js";import"./CategoricalChart-BjdNeZus.js";import"./CartesianAxis-CFIoFlQq.js";import"./Layer-Bl4_p7tQ.js";import"./Text-BbpnDADx.js";import"./ZIndexLayer-nTtyjQ_y.js";import"./Label-ZBDNvnVA.js";import"./types-DenrudN8.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./getRadiusAndStrokeWidthFromDot-BXb_S4M7.js";import"./Curve-CtLise9H.js";import"./step-j0z1Q9Df.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-COnylpsr.js";import"./dataEntryStyles-DRwXtOFr.js";import"./ActivePoints-C8PL7hwA.js";import"./Dot-SzxmAKW4.js";import"./activeStyles-D87wh8s_.js";import"./useAnimationId-zHM8H0JV.js";import"./Symbols-BgX9PhQk.js";import"./symbol-8CqJa3yJ.js";import"./ErrorBarContext-BQq0_Wa6.js";import"./SetGraphicalItem-4PKddJ8E.js";import"./ActiveShapeUtils-CdwKqwjG.js";import"./useEffectiveDataKey-lk57BKyR.js";import"./CartesianScaleHelper-C9Oze4oB.js";const ge={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},fe=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
