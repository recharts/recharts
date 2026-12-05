import{R as t}from"./iframe-f0HxxrqW.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-BTVUmKeU.js";import{B as p}from"./BarChart-JXW9-2Xc.js";import{X as l}from"./XAxis-Dq8TLvDM.js";import{Y as h}from"./YAxis-Ce5ytj1W.js";import{B as x}from"./Brush-D6DpZpjr.js";import{B as c}from"./Bar-DLI7gljy.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BRr6-teP.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-D2Xbvp-V.js";import"./index-DrNcpe6Q.js";import"./index-B8Lg6NNm.js";import"./RechartsWrapper-5XSQkfl4.js";import"./axisSelectors-BUtUTV9K.js";import"./polarAxisSelectors-BKJl6NwQ.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-BNyhd-wt.js";import"./index-CWyAWiiY.js";import"./index-BP74Nn7S.js";import"./renderedTicksSlice-CEljSRD4.js";import"./index-BwChqF0G.js";import"./fillDefinitions-BAy4h8v8.js";import"./CartesianChart-DxWP8pZj.js";import"./chartDataContext-DRjEOACc.js";import"./CategoricalChart-6BHWZPJt.js";import"./CartesianAxis-Dkr9O1Oy.js";import"./Layer-CwPlipjg.js";import"./Text-xeMH39xZ.js";import"./ZIndexLayer-BXLg0_J2.js";import"./Label-pbaHi5f-.js";import"./types-BKUbPqL9.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./dataEntryStyles-CoU7Z17r.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-CIopvz9H.js";import"./useAnimationId-DQWnEbjO.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DXrAzLGt.js";import"./tooltipContext-BUCnlSCv.js";import"./ErrorBarContext-ZdEeHHEf.js";import"./activeStyles-grvlLVUo.js";import"./SetGraphicalItem-DYYQKq1K.js";import"./getZIndexFromUnknown-CbAb2mux.js";import"./useEffectiveDataKey-BfQ57glJ.js";import"./useZoomAwareAnimation-Bu6H6zhx.js";import"./omit-DISrnaNM.js";import"./isArguments-D_mRQkS-.js";const lt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},ht=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
