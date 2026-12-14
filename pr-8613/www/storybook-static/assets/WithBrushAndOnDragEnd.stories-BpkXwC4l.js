import{R as t}from"./iframe-B4VaDLo7.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-Bazk8ZMh.js";import{B as p}from"./BarChart-BxNmbDgk.js";import{X as l}from"./XAxis--b8Ez9nY.js";import{Y as h}from"./YAxis-D_H5RAR_.js";import{B as x}from"./Brush-Dh3pKybN.js";import{B as c}from"./Bar-CnE7Kw-0.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-6Hri0rmP.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-6WEJQ0Ak.js";import"./index-DFNh3km4.js";import"./index-Cmv5wrmC.js";import"./RechartsWrapper-6gobJBhS.js";import"./axisSelectors-Df4OKw-z.js";import"./polarAxisSelectors-DVrhcgKF.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CHToGO6S.js";import"./index-p-9XVVvU.js";import"./renderedTicksSlice-B-5rRkbA.js";import"./index-CtlU75i6.js";import"./fillDefinitions-DmLcJXof.js";import"./CartesianChart-BCrTHizp.js";import"./chartDataContext-iHVBmXM2.js";import"./CategoricalChart-wla3esYU.js";import"./CartesianAxis-DNvPG37n.js";import"./tags-1ets24TJ.js";import"./Layer-CqRf6enH.js";import"./Text-DpXmF8v7.js";import"./ZIndexLayer-_yh5gUIz.js";import"./Label-B6aV7KtY.js";import"./types-NHnJbH7d.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-CZ505khy.js";import"./Rectangle-YTjQ6djr.js";import"./useAnimationId-BFssd95Z.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DfxMDZs-.js";import"./tooltipContext-CNoPcIZS.js";import"./ErrorBarContext-Dh3KFoxM.js";import"./activeStyles-cMcUsuRo.js";import"./SetGraphicalItem-CV67XRAC.js";import"./getZIndexFromUnknown-BdJZFXGY.js";import"./useEffectiveDataKey-AecVoexH.js";const mt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},st=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
}`,...(o=(i=e.parameters)==null?void 0:i.docs)==null?void 0:o.source}}};export{e as WithBrushAndOnDragEnd,st as __namedExportsOrder,mt as default};
