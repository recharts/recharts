import{R as t}from"./iframe-DrcbmmTE.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-C4kRHFcQ.js";import{B as p}from"./BarChart-DyHIHr71.js";import{X as l}from"./XAxis-CpmgTk3e.js";import{Y as h}from"./YAxis-5_rSTIbf.js";import{B as x}from"./Brush-DMVfzo5x.js";import{B as c}from"./Bar-CvXRtNPv.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-D2Q0u-Ht.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-BCFP0bhf.js";import"./index-B8ocX0Wf.js";import"./index-Goh0PaS4.js";import"./RechartsWrapper-DH4O18rG.js";import"./axisSelectors-BLw8Datj.js";import"./polarAxisSelectors-BqvmbRvk.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-BTVZPC3r.js";import"./index-Ti_jeQTa.js";import"./index-D36iL68d.js";import"./renderedTicksSlice-Bnr3CHR6.js";import"./index-D-h4gSdr.js";import"./fillDefinitions-BZdRTsNK.js";import"./CartesianChart-B4lCh_oA.js";import"./chartDataContext-BHgbNbYK.js";import"./CategoricalChart-Ck_2Qlg9.js";import"./CartesianAxis-Dzxmk6rQ.js";import"./Layer-BIJsBAse.js";import"./Text-Co_Op4vO.js";import"./ZIndexLayer-L6-zwPBi.js";import"./Label-DSDvQFpU.js";import"./types-fx08zSWR.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./dataEntryStyles-CBj08ON9.js";import"./Rectangle-BSwYebsg.js";import"./useAnimationId-_1KK6CaT.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BC6MgN-Y.js";import"./tooltipContext-BGnpIRoy.js";import"./ErrorBarContext-Cf0wYsiW.js";import"./activeStyles-DYMCMEAV.js";import"./SetGraphicalItem-D7h4Jr8f.js";import"./getZIndexFromUnknown-B38Z8IH3.js";import"./useEffectiveDataKey-BBIokee7.js";import"./useZoomAwareAnimation-2yGQc4MY.js";import"./omit-BnerKwB_.js";import"./isArguments-D_mRQkS-.js";const pt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},lt=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
