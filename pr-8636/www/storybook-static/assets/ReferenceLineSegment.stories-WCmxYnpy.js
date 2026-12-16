import{R as e}from"./iframe-Dsf4R1hi.js";import{R as i}from"./zIndexSlice-a35ZYKWU.js";import{C as n}from"./ComposedChart-CP-V0_Rj.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-RuLa3I4y.js";import{X as s}from"./XAxis-GFcVOwYA.js";import{Y as c}from"./YAxis-D8Vg1jik.js";import{L as d}from"./Line-aLy8xqDJ.js";import{R as g}from"./ReferenceLine-C_VaJT8h.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DKxul8E3.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-Bfwdv_rZ.js";import"./index-CWOGwVQG.js";import"./index-BggrnqOE.js";import"./RechartsWrapper-BSmF3N5n.js";import"./axisSelectors-B4NF4FwL.js";import"./polarAxisSelectors-Cy2HG1QH.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-Bn0oCcIa.js";import"./index-JMu7Zzfv.js";import"./renderedTicksSlice-DsCXVOHZ.js";import"./index-DZg2zgug.js";import"./fillDefinitions-DxhV3RLp.js";import"./CartesianChart-DxAKwzeh.js";import"./chartDataContext-DS6bVlIy.js";import"./CategoricalChart-JhkThlb4.js";import"./CartesianAxis-WlR_Etmx.js";import"./tags-1ets24TJ.js";import"./Layer-Dn7bSIgO.js";import"./Text-svp2UwyZ.js";import"./ZIndexLayer-CWFzxXlQ.js";import"./Label-C__drpTz.js";import"./types-strryqAR.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getMaxDotSize-DDTu7hRd.js";import"./dataEntryStyles-5361uwQc.js";import"./Curve-BLFEmlu-.js";import"./step-mbvGwLwX.js";import"./path-BBMZd4YL.js";import"./useAnimationId-cXl8wPCF.js";import"./ActivePoints-Ce9oseyZ.js";import"./Dot-VAyyb7EV.js";import"./Symbols-9U-snZh5.js";import"./symbol-DVIr4Ff8.js";import"./activeStyles-CZGcldC2.js";import"./ErrorBarContext-DRldiGGC.js";import"./SetGraphicalItem-C32F-IcU.js";import"./ActiveShapeUtils-BliNFkgc.js";import"./useEffectiveDataKey-BUYvxRNY.js";import"./CartesianScaleHelper-C9Oze4oB.js";const de={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},ge=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
