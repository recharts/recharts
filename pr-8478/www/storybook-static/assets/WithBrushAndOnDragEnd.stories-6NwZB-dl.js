import{R as t}from"./iframe-Cj0Sfzfp.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-L2Gg6a5O.js";import{B as p}from"./BarChart-CifLUD0l.js";import{X as l}from"./XAxis-ybxxusJj.js";import{Y as h}from"./YAxis-DkKsfIHG.js";import{B as x}from"./Brush-BD0rwT_X.js";import{B as c}from"./Bar-B-BSTI2C.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Dd-m7H8d.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-DeRJgS-U.js";import"./index-Bw2IwkXu.js";import"./index-DZpI-JJO.js";import"./RechartsWrapper-BdnjrGGe.js";import"./axisSelectors-BQpPxuA3.js";import"./polarAxisSelectors-_aKU8efK.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-CnBcGPCa.js";import"./index-BZnE1LoA.js";import"./index-QDSrjLxO.js";import"./renderedTicksSlice-CGtENkhG.js";import"./index-CMKtQPcB.js";import"./fillDefinitions-CPBMySYV.js";import"./CartesianChart-DAV367Ig.js";import"./chartDataContext-zQffChOY.js";import"./CategoricalChart-2FJKxXry.js";import"./CartesianAxis-D6zlkVPY.js";import"./Layer--iYCqVGs.js";import"./Text-Dmti1nfk.js";import"./ZIndexLayer-C5ZqiGx0.js";import"./Label-CYK0pNTO.js";import"./types-BTOK3bfD.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./dataEntryStyles-BBKKcPlg.js";import"./Rectangle-BDQjPMQO.js";import"./useAnimationId-D_FMIVt6.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BUTMKzIr.js";import"./tooltipContext-BmsrhCFu.js";import"./ErrorBarContext-CloZ3i_W.js";import"./activeStyles-BLANvGGQ.js";import"./SetGraphicalItem-CATKpuH1.js";import"./getZIndexFromUnknown-DOYrgu2m.js";import"./useEffectiveDataKey-DS4tUgTy.js";import"./useZoomAwareAnimation-BQ_9y47O.js";import"./omit-D1MrMd5l.js";import"./isArguments-D_mRQkS-.js";const pt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},lt=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
