import{R as e}from"./iframe-BthJJtMy.js";import{R as i}from"./zIndexSlice-DuSzC55-.js";import{C as n}from"./ComposedChart-BaCp9hgL.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-B_xwfTfY.js";import{X as s}from"./XAxis-D2GHjuBf.js";import{Y as c}from"./YAxis-gX6yrFLo.js";import{L as d}from"./Line-CcJ50plZ.js";import{R as g}from"./ReferenceLine-DI2ljAm8.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DDR7hVnD.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-zaIatNPm.js";import"./index-DdQqCLDf.js";import"./index-cBtFJDmf.js";import"./RechartsWrapper-CwtoOEQw.js";import"./axisSelectors-D3Jak8_3.js";import"./polarAxisSelectors-DMaZFOS9.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-BMBwCCuu.js";import"./index-D2WGxqzL.js";import"./index-BJ0i3tu6.js";import"./renderedTicksSlice-_S0M9Blt.js";import"./index-CqRnu5if.js";import"./fillDefinitions-DXNHL-kL.js";import"./CartesianChart-93tj7HfB.js";import"./chartDataContext-EWg6049N.js";import"./CategoricalChart-BzCPgZiD.js";import"./CartesianAxis-ClGC_kWO.js";import"./Layer-DGSZXcBi.js";import"./Text-C0_peqyI.js";import"./ZIndexLayer-DKAOaPHG.js";import"./Label-BB6tQ8QD.js";import"./types-DtoYKPT3.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./getRadiusAndStrokeWidthFromDot-ByS1twsY.js";import"./Curve-Bzmhi7Cr.js";import"./step-tuVLjIMl.js";import"./path-BBMZd4YL.js";import"./dataEntryStyles-CuHjdOvE.js";import"./ActivePoints-Dci9Xp__.js";import"./Dot-BA2qd1v6.js";import"./activeStyles-zzV9HTJz.js";import"./useAnimationId-DFDtHr-t.js";import"./Symbols-BRI11Y-A.js";import"./symbol-CnjbTwih.js";import"./ErrorBarContext-D_1OtZZ8.js";import"./SetGraphicalItem-BS_Qt6oA.js";import"./ActiveShapeUtils-gu2jr2_U.js";import"./useEffectiveDataKey-C1sQD_FN.js";import"./CartesianScaleHelper-C9Oze4oB.js";const de={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},ge=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
