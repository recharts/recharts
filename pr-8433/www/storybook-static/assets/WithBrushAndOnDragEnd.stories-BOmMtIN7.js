import{R as t}from"./iframe-DGK7ftz0.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-Dz-dPokz.js";import{B as p}from"./BarChart-BZ0TnoNQ.js";import{X as l}from"./XAxis-CmRF6NLt.js";import{Y as h}from"./YAxis-lzmryVHz.js";import{B as x}from"./Brush-B1qWcHeg.js";import{B as c}from"./Bar-Bn2uadMq.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-akUUVTvU.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-U3D2IsDH.js";import"./index-EgHmP0q7.js";import"./index-DYMfj0qp.js";import"./RechartsWrapper-1Ukjj6JU.js";import"./axisSelectors-CV1muoOR.js";import"./polarAxisSelectors-C0m5MCF0.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-D3eHVvZ2.js";import"./index-C08Q30EB.js";import"./index-BNAwBu-h.js";import"./renderedTicksSlice-DPxUqE76.js";import"./index-P1d4iAqI.js";import"./fillDefinitions-DRPWsASc.js";import"./CartesianChart-ChAtQvw0.js";import"./chartDataContext-DgMb0i64.js";import"./CategoricalChart-3YRg5HVM.js";import"./CartesianAxis-Bf7Npq0d.js";import"./Layer-DHy9Vh_A.js";import"./Text-1Cmp6WqQ.js";import"./ZIndexLayer-ChM1w7wV.js";import"./Label-DFnkEgTG.js";import"./types-CrvBZoi4.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./dataEntryStyles-lEAS4YlU.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-Bfd14Ynl.js";import"./useAnimationId-anWuNFrB.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-B8_13Bcq.js";import"./tooltipContext-BVu5zOUv.js";import"./ErrorBarContext-DCsxjvAN.js";import"./activeStyles-DwwCuQt3.js";import"./SetGraphicalItem-a3pbySYW.js";import"./getZIndexFromUnknown-CrN1BM2f.js";import"./useEffectiveDataKey-D7uJ8kcO.js";import"./useZoomAwareAnimation-CsMiRqeQ.js";import"./omit-BT72R42A.js";import"./isArguments-D_mRQkS-.js";const lt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},ht=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
