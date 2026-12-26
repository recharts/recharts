import{R as t}from"./iframe-B_T8oiap.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-Cy51zyhH.js";import{B as p}from"./BarChart-CTN0bLjS.js";import{X as l}from"./XAxis-CI0scMAn.js";import{Y as h}from"./YAxis-BF7lj1V_.js";import{B as x}from"./Brush-_0a3Y7cA.js";import{B as c}from"./Bar-CBJWTkOh.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-5JyEowAG.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-BTn8A5Ow.js";import"./index-Ds1L3icu.js";import"./index-DSyMctSv.js";import"./RechartsWrapper-DqM8jpqb.js";import"./axisSelectors-DtdxGdo6.js";import"./polarAxisSelectors-BNFU40U4.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BQ2I9uWl.js";import"./index-BZqANZam.js";import"./renderedTicksSlice-4WQ_SjJJ.js";import"./index-DpEyy-uS.js";import"./fillDefinitions-9HCqSvbr.js";import"./CartesianChart-DKJsM8RO.js";import"./chartDataContext-irrMg7K6.js";import"./CategoricalChart-CjYPGDut.js";import"./CartesianAxis-C0mhQSHX.js";import"./tags-1ets24TJ.js";import"./Layer-Beb9BqRQ.js";import"./Text-DpWcIPGL.js";import"./ZIndexLayer-DtTSTPym.js";import"./Label-Dy4mTb6g.js";import"./types-DRV8myEZ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-DTUFyOWQ.js";import"./Rectangle-B0VyCn-H.js";import"./useAnimationId-B6XmN604.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DrF1q3pd.js";import"./tooltipContext-BOZEt6C_.js";import"./ErrorBarContext-BkvMHWYA.js";import"./activeStyles-Da8bm1yp.js";import"./SetGraphicalItem-DjjVh0Lw.js";import"./getZIndexFromUnknown-C-le9Mcu.js";import"./useEffectiveDataKey-BcGwRxK3.js";const st={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},pt=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
}`,...(o=(i=e.parameters)==null?void 0:i.docs)==null?void 0:o.source}}};export{e as WithBrushAndOnDragEnd,pt as __namedExportsOrder,st as default};
