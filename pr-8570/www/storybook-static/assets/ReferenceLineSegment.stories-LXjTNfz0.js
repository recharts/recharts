import{R as e}from"./iframe-DTXXVZs5.js";import{R as i}from"./zIndexSlice-DtenBKRE.js";import{C as n}from"./ComposedChart-DVGkh-R-.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-CF9oO_AD.js";import{X as s}from"./XAxis-BPNFWFdg.js";import{Y as c}from"./YAxis-DMMkOgu2.js";import{L as d}from"./Line-DM0XoKW0.js";import{R as g}from"./ReferenceLine-zkk0ccZj.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-D_wNRds0.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-nYxJWCKn.js";import"./index-CnnZDVMD.js";import"./index-DGXyp3r_.js";import"./RechartsWrapper-D-oC1LKe.js";import"./axisSelectors-HTthLoVv.js";import"./polarAxisSelectors-BQT7u7iR.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BbJ3KrNw.js";import"./index-CJo8P_Ps.js";import"./renderedTicksSlice-C0NYYfic.js";import"./index-Dvk_R3V3.js";import"./fillDefinitions-CAYQbN16.js";import"./CartesianChart-5mNcY8p9.js";import"./chartDataContext-DRnnwpaG.js";import"./CategoricalChart-CCz_6zXM.js";import"./CartesianAxis-CemvWmIW.js";import"./tags-1ets24TJ.js";import"./Layer-DYVSIZ4I.js";import"./Text-BTHZrmRO.js";import"./ZIndexLayer-gdXZQ3uN.js";import"./Label-BRgEE09r.js";import"./types-aWZjAJD2.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getRadiusAndStrokeWidthFromDot-DaElFqY3.js";import"./Curve-B92eeAJp.js";import"./step-a5WkizbO.js";import"./path-BBMZd4YL.js";import"./useAnimationId-BusTovL3.js";import"./dataEntryStyles-CgBOyT8U.js";import"./ActivePoints-D6CAMZKW.js";import"./Dot-DrmPf7UF.js";import"./activeStyles-v0sRiY2B.js";import"./Symbols-B2FsKvdS.js";import"./symbol-C5tqcwJH.js";import"./ErrorBarContext-CzC3QpmA.js";import"./SetGraphicalItem-xbbilDpp.js";import"./ActiveShapeUtils-DMDHIkz1.js";import"./useEffectiveDataKey-Cxw6D_sg.js";import"./CartesianScaleHelper-C9Oze4oB.js";const de={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},ge=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
