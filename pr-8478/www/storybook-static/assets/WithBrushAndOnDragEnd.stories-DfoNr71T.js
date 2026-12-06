import{R as t}from"./iframe-BAckiTda.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-DOqIufn7.js";import{B as p}from"./BarChart-B6u-f-5I.js";import{X as l}from"./XAxis-BsL85Y-h.js";import{Y as h}from"./YAxis-XEDccWB-.js";import{B as x}from"./Brush-5nDpJMQC.js";import{B as c}from"./Bar-A8OCWAoO.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-WqViQFR_.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-LAPAyUXX.js";import"./index-CgTADvBe.js";import"./index-DV-H2wQv.js";import"./RechartsWrapper-BH2cVUyB.js";import"./axisSelectors-B3ylXVVk.js";import"./polarAxisSelectors-DEb0SWw8.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-pAgp6x_N.js";import"./index-CKDHvBaB.js";import"./index-blGy-L0b.js";import"./renderedTicksSlice-DAVTJXnS.js";import"./index-DPoXaP3G.js";import"./fillDefinitions-BZfr1IQP.js";import"./CartesianChart-C9ZI-Hfs.js";import"./chartDataContext-C0X2dBp9.js";import"./CategoricalChart-9X-Hfb3f.js";import"./CartesianAxis-CJWeujrp.js";import"./Layer-Ce-q_0cF.js";import"./Text-CM3OYNiJ.js";import"./ZIndexLayer-DEzqFT7w.js";import"./Label-DRp-kao9.js";import"./types-CY4_E38V.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./dataEntryStyles-D7iE0KeG.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-CAqHjYek.js";import"./useAnimationId-BbRg3YYd.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-Bio7WX5t.js";import"./tooltipContext-BtBtwQ8s.js";import"./ErrorBarContext-CdhdEXI3.js";import"./activeStyles-BnxkXxtt.js";import"./SetGraphicalItem-3EsDPb3m.js";import"./getZIndexFromUnknown-Df7RnnGc.js";import"./useEffectiveDataKey-BSDEqaq8.js";import"./useZoomAwareAnimation-7rDsfFb1.js";import"./omit-CsVccShH.js";import"./isArguments-D_mRQkS-.js";const lt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},ht=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
