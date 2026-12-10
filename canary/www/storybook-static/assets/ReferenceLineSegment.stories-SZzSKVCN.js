import{R as e}from"./iframe-4zf67emj.js";import{R as i}from"./zIndexSlice-CmnnOi26.js";import{C as n}from"./ComposedChart-CqFDIZGa.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-8Ay8pmDD.js";import{X as s}from"./XAxis-P14lHDjg.js";import{Y as c}from"./YAxis-DdJVXvXR.js";import{L as d}from"./Line-qg2m5cRz.js";import{R as g}from"./ReferenceLine-BafgllNW.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CihUTLhq.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-DZyS0Lr6.js";import"./index-BAEVwyXN.js";import"./index-PxkqdKd3.js";import"./RechartsWrapper-Dlp0hNs7.js";import"./axisSelectors-_Vyk1mmq.js";import"./polarAxisSelectors-BTopoysG.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CuWI-LPT.js";import"./index-_cYtadyh.js";import"./renderedTicksSlice-67Voeft4.js";import"./index-BA_V5-FP.js";import"./fillDefinitions-B1fP5j6n.js";import"./CartesianChart-BOKfX9HA.js";import"./chartDataContext-Cw639oKW.js";import"./CategoricalChart-DtKeds1M.js";import"./CartesianAxis-C2NzBTI_.js";import"./tags-1ets24TJ.js";import"./Layer-Bdq-vJFd.js";import"./Text-BT0ZFNGA.js";import"./ZIndexLayer-DdbU7yhm.js";import"./Label-CZvAgb7-.js";import"./types-DeALNHLN.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getRadiusAndStrokeWidthFromDot-rGCVchZp.js";import"./Curve-o8h9uAG7.js";import"./step-CBFZxUxs.js";import"./path-BBMZd4YL.js";import"./useAnimationId-DSlwhIlk.js";import"./dataEntryStyles-sjWgDQU3.js";import"./ActivePoints-B0pBxpcQ.js";import"./Dot-N9uOT-dQ.js";import"./activeStyles-CnGsf2vd.js";import"./Symbols-CV-PDJU9.js";import"./symbol-CkIbqGTB.js";import"./ErrorBarContext-B-R0yttX.js";import"./SetGraphicalItem-BQTJysrc.js";import"./ActiveShapeUtils-C3MK-2tG.js";import"./useEffectiveDataKey-D3QgqKrQ.js";import"./CartesianScaleHelper-C9Oze4oB.js";const de={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},ge=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
