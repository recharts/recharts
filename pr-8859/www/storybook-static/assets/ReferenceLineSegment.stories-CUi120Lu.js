import{R as e}from"./iframe-CSYbsnRZ.js";import{R as i}from"./zIndexSlice-BZRjrftc.js";import{C as n}from"./ComposedChart-D54tu_tT.js";import{p}from"./Page-Cj8EiXz7.js";import{C as a}from"./CartesianGrid-C83Zq1Nr.js";import{X as s}from"./XAxis-CGWUrTA1.js";import{Y as c}from"./YAxis-Cs-1l8fn.js";import{L as d}from"./Line-C2PaWgex.js";import{R as g}from"./ReferenceLine-C971bqAM.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-W4IkhYr-.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-xOZQZQtP.js";import"./index-DVj5b6P5.js";import"./index-Do1h1M-k.js";import"./RechartsWrapper-C1W3xKPZ.js";import"./axisSelectors-DrxA-jMo.js";import"./viewport-DCkuO9OJ.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-BPL8ULRm.js";import"./index-CSzeP254.js";import"./renderedTicksSlice-8bd7mGcK.js";import"./index-BLS8yhVN.js";import"./fillDefinitions-DX0xAMMr.js";import"./CartesianChart-BSPrTgQM.js";import"./chartDataContext-D_BzBxFh.js";import"./CategoricalChart-AD8jwDFw.js";import"./getTicks-DhD-bLb4.js";import"./Text-DbLetFU0.js";import"./ZIndexLayer-vO6FOyeH.js";import"./CartesianAxis-DxWXv2Rr.js";import"./tags-1ets24TJ.js";import"./Layer-B28sm5JX.js";import"./Label-CHJq413w.js";import"./types-C32iagKU.js";import"./zoomAnimationRegistry-DZLyU1hy.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./Curve-BdPxvokL.js";import"./step-CMXzN6P-.js";import"./path-BBMZd4YL.js";import"./useAnimationId-OZluSlqI.js";import"./dataEntryStyles-b55HGHKA.js";import"./ActivePoints-CHRiiXxK.js";import"./Dot-DGmPTIuk.js";import"./Symbols-DRCXuO2k.js";import"./symbol-DlqVlgjP.js";import"./activeStyles-B9bO2kC4.js";import"./ErrorBarContext-BJ-BModZ.js";import"./SetGraphicalItem-B-DVTOZs.js";import"./useIsDotOffScreen--qVYAvDw.js";import"./ActiveShapeUtils-D3ZU4ddg.js";import"./useEffectiveDataKey-CufRAcIw.js";import"./CartesianScaleHelper-C9Oze4oB.js";const he={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:p,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(a,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},le=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
