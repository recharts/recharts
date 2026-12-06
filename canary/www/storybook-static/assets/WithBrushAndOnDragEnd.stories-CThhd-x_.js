import{R as t}from"./iframe-BwQOarCv.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-Dw5N3AN7.js";import{B as p}from"./BarChart-j31CIVpu.js";import{X as l}from"./XAxis-CevTrBW2.js";import{Y as h}from"./YAxis-BDRhKjcO.js";import{B as x}from"./Brush-DA9XBHqv.js";import{B as c}from"./Bar-DU6n3aeO.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Bx5dLy4a.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-Bz3WqsIG.js";import"./index-DZX0PkU2.js";import"./index-CUmGdJzJ.js";import"./RechartsWrapper-ZKGx2Be-.js";import"./axisSelectors-B1g_DgmO.js";import"./polarAxisSelectors-8PpXjLl6.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DkR5cJLM.js";import"./index-CiXu6xax.js";import"./index-D2DVivOI.js";import"./renderedTicksSlice-BTCWNy8m.js";import"./index-Dd2SPGDS.js";import"./fillDefinitions-CCfZQ-Oi.js";import"./CartesianChart-B2nouMak.js";import"./chartDataContext-BQ8bDq42.js";import"./CategoricalChart-BcKoAFGB.js";import"./CartesianAxis-CTh8HA1o.js";import"./Layer-Bfpsqvb2.js";import"./Text-DlYv3p5K.js";import"./ZIndexLayer-jiKm3yDu.js";import"./Label-BgdCedIs.js";import"./types-B8wmtQCx.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./dataEntryStyles-BjsaDCbp.js";import"./Rectangle-0bmBOvUN.js";import"./useAnimationId-AEwmDJvP.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-nFRmjEdz.js";import"./tooltipContext-Di5E7x3F.js";import"./ErrorBarContext-i5NFgtoo.js";import"./activeStyles-BHTDgQf2.js";import"./SetGraphicalItem-CI9CO3TK.js";import"./getZIndexFromUnknown-GI6PzOOK.js";import"./useEffectiveDataKey-D-0QygB5.js";import"./useZoomAwareAnimation-DLvt9NOd.js";import"./omit-DXImIiVc.js";import"./isArguments-D_mRQkS-.js";const pt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},lt=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
