import{R as t}from"./iframe-EWH5tshr.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-C3ThPeXk.js";import{B as p}from"./BarChart-B7z6Fbzr.js";import{X as l}from"./XAxis-BtVqpkkr.js";import{Y as h}from"./YAxis-D4yE4xYH.js";import{B as x}from"./Brush-DYD7n22x.js";import{B as c}from"./Bar-CQ8CmLIK.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DmIMyfPx.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-BumURjDS.js";import"./index-CcQLDyIr.js";import"./index-DM2dexhH.js";import"./RechartsWrapper-sSwAU7VX.js";import"./axisSelectors-D1V0zpbG.js";import"./polarAxisSelectors-B6BZTlYm.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-7-XvlrJG.js";import"./index-Ce8fsTWO.js";import"./index-Ckn__etI.js";import"./renderedTicksSlice-un00eF7I.js";import"./index-BuNSL7Yk.js";import"./fillDefinitions-nGwKOL60.js";import"./CartesianChart-PqvMzzvx.js";import"./chartDataContext-DzGyUvMm.js";import"./CategoricalChart-Cq5-ArI0.js";import"./CartesianAxis-CiHQXf6A.js";import"./Layer-BcvZMeG6.js";import"./Text-CI91-7--.js";import"./ZIndexLayer-WSJOtZ9l.js";import"./Label-WpjJqoZE.js";import"./types-LLdztN5M.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./dataEntryStyles-B5VQMlc3.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-CmTkzCWN.js";import"./useAnimationId-peK3Or-f.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-9tYo9Qqo.js";import"./tooltipContext-CGN-xrFL.js";import"./ErrorBarContext-DR6vKcIh.js";import"./activeStyles-DXqtIioo.js";import"./SetGraphicalItem-BBVnV8SD.js";import"./getZIndexFromUnknown-CgLPVkXs.js";import"./useEffectiveDataKey-CypLMPTS.js";import"./useZoomAwareAnimation-CihaVp1D.js";import"./omit-2UgcJWHm.js";import"./isArguments-D_mRQkS-.js";const lt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},ht=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
