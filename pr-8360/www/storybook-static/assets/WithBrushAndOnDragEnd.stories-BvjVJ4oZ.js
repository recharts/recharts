import{R as t}from"./iframe-DqraAks0.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-Blm_TMyY.js";import{B as p}from"./BarChart-DczYD3vZ.js";import{X as l}from"./XAxis-BaHsHYrq.js";import{Y as h}from"./YAxis-Sz-nzPbf.js";import{B as x}from"./Brush-BuinRsC9.js";import{B as c}from"./Bar-CWxQgM8b.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BYeVhfqY.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-iTSD1S56.js";import"./index-EfD0OZZ3.js";import"./index-lcLgT5Pq.js";import"./RechartsWrapper-obOlEuH2.js";import"./axisSelectors-CCC7Hu4e.js";import"./polarAxisSelectors-zGlp8wDm.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-CDqYoIuw.js";import"./index-CGgMeqnx.js";import"./index-wujzHMhW.js";import"./renderedTicksSlice-T37M37la.js";import"./index-BL5q_wRP.js";import"./fillDefinitions-CcoJm0Cm.js";import"./CartesianChart-CRRmmOyH.js";import"./chartDataContext-BfFCUtRM.js";import"./CategoricalChart-C9Jr0po6.js";import"./CartesianAxis-DT-iLkka.js";import"./Layer-DYgzFuoi.js";import"./Text-ClL5fwSz.js";import"./ZIndexLayer-DbjhYGjQ.js";import"./Label-E2PT4LoH.js";import"./types-CDRKulwp.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./dataEntryStyles-Caawyse6.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-Cy2vL_4l.js";import"./useAnimationId-Cqt5VAhB.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-tWE7BpBW.js";import"./tooltipContext-C50z3W-u.js";import"./ErrorBarContext-zYSdp-PI.js";import"./activeStyles-BnxtKS62.js";import"./SetGraphicalItem-CbJsD981.js";import"./getZIndexFromUnknown-6DrLLMsz.js";import"./useEffectiveDataKey-UGm--J5I.js";import"./omit-D3-DX1Vx.js";import"./isArguments-yB-y1yaH.js";const pt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},lt=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
  render: () => {
    const [dragIndexes, setDragIndexes] = React.useState<BrushStartEndIndex>({
      startIndex: 0,
      endIndex: dateWithValueData.length - 1
    });
    return (
      // Calc compensates for the text above the chart
      <div style={{
        width: '100%',
        height: 'calc(100% - 84px)'
      }}>
        <div>
          Start index:
          {dragIndexes.startIndex}
        </div>
        <div>
          End index:
          {dragIndexes.endIndex}
        </div>
        <ResponsiveContainer>
          <BarChart data={dateWithValueData}>
            <XAxis dataKey="value" />
            <YAxis />
            <Brush dataKey="name" height={30} onDragEnd={indexes => {
              setDragIndexes(indexes as BrushStartEndIndex);
            }} />
            <Bar dataKey="value" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    );
  }
}`,...(o=(i=e.parameters)==null?void 0:i.docs)==null?void 0:o.source}}};export{e as WithBrushAndOnDragEnd,lt as __namedExportsOrder,pt as default};
