import{R as t}from"./iframe-BOQ4TPPn.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-BTa5LeHk.js";import{B as p}from"./BarChart-Y9kxyLHi.js";import{X as l}from"./XAxis-CGSzTTtO.js";import{Y as h}from"./YAxis-DFNOkMwb.js";import{B as x}from"./Brush-fN3bGOVW.js";import{B as c}from"./Bar-B1ksRr4u.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DUBwQStk.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-BjkwW_iT.js";import"./index-Bzyb_NHg.js";import"./index-BrEPFNzL.js";import"./RechartsWrapper-D-zyLTwy.js";import"./axisSelectors-nnGwhWra.js";import"./polarAxisSelectors-6r38Ws7A.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-WBXXbIn7.js";import"./index-DEeDddOa.js";import"./index-BAyqBD0R.js";import"./renderedTicksSlice-Bz85f47y.js";import"./index-Cc2LeP19.js";import"./fillDefinitions-0CZ5pJHy.js";import"./CartesianChart-B_jRyQVD.js";import"./chartDataContext-DJEvXhDS.js";import"./CategoricalChart-BnjRqHud.js";import"./CartesianAxis-BHotDXJL.js";import"./Layer-JDHvRsHA.js";import"./Text-G7hz2re4.js";import"./ZIndexLayer-srvUwcH0.js";import"./Label-Ck8stOM6.js";import"./types-BLm7htka.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./dataEntryStyles-Bq0CGuel.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-JfDamb53.js";import"./useAnimationId-CoUkvj67.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BxPwYRdg.js";import"./tooltipContext-AUt5b40v.js";import"./ErrorBarContext-BKBLU3lK.js";import"./activeStyles-iQSuByAb.js";import"./SetGraphicalItem-BZDS-5ZE.js";import"./getZIndexFromUnknown-BVjdHnix.js";import"./useEffectiveDataKey-1POVgpGG.js";import"./useZoomAwareAnimation-DVEVFpEb.js";import"./omit-CWaiX0d6.js";import"./isArguments-D_mRQkS-.js";const lt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},ht=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
