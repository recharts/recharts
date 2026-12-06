import{R as t}from"./iframe-Rj1JtEmh.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-ceCWHOp9.js";import{B as p}from"./BarChart-HOdrh_ST.js";import{X as l}from"./XAxis-C6WOXkh0.js";import{Y as h}from"./YAxis-BPM5clmt.js";import{B as x}from"./Brush-BY8Jke9C.js";import{B as c}from"./Bar-BR3rKlKj.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DOZkznpS.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-Dnvq8dJX.js";import"./index-DX97U3Aa.js";import"./index-QdHlB42V.js";import"./RechartsWrapper-qkW0YLbB.js";import"./axisSelectors-BtmZ5kQy.js";import"./polarAxisSelectors-DCdckXKh.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-BS9Da6Co.js";import"./index-BxyKiGOh.js";import"./index-CURfV8pF.js";import"./renderedTicksSlice-mhFboIBa.js";import"./index-DHhBJZGE.js";import"./fillDefinitions-DngMCX0i.js";import"./CartesianChart-BVynXdWy.js";import"./chartDataContext-p68pHrIM.js";import"./CategoricalChart-7mMy9zKA.js";import"./CartesianAxis-CHtTquIu.js";import"./Layer-BzsXRM-X.js";import"./Text-CPxqMXT_.js";import"./ZIndexLayer-CFoVvSyw.js";import"./Label-DbttauHL.js";import"./types-FRrvCNoX.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./dataEntryStyles-CkvOOdG_.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-DaJ8Y9JF.js";import"./useAnimationId-R-Dec-Xv.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DOKoWIYH.js";import"./tooltipContext-BQFTA3bu.js";import"./ErrorBarContext-CC0kAHVZ.js";import"./activeStyles-DJG13_cb.js";import"./SetGraphicalItem-CmlCQrHu.js";import"./getZIndexFromUnknown-DL7HzmTp.js";import"./useEffectiveDataKey-DOiqxcZY.js";import"./useZoomAwareAnimation-BdJxTk47.js";import"./omit-D0uJq9JS.js";import"./isArguments-D_mRQkS-.js";const lt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},ht=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
}`,...(o=(i=e.parameters)==null?void 0:i.docs)==null?void 0:o.source}}};export{e as WithBrushAndOnDragEnd,ht as __namedExportsOrder,lt as default};
