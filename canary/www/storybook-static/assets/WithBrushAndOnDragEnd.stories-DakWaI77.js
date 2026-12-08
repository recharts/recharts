import{R as t}from"./iframe-BCcMQ2ut.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-CKP2AXoK.js";import{B as p}from"./BarChart-BMg4cnXX.js";import{X as l}from"./XAxis-oGEqo4VR.js";import{Y as h}from"./YAxis-BP5MsehX.js";import{B as x}from"./Brush-j_XPXmT9.js";import{B as c}from"./Bar-DZ8DpcA3.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-s5EMRamN.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-XvsCHANl.js";import"./index-9hBEY6iv.js";import"./index-DRTutiaT.js";import"./RechartsWrapper-D3D9jvoV.js";import"./axisSelectors-DO8mbJ09.js";import"./polarAxisSelectors-DsIGwpU6.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DBPR8cjJ.js";import"./index-BRHeiuaX.js";import"./index-BnCsjHGj.js";import"./renderedTicksSlice-C3LtPu6t.js";import"./index-C_htcEGH.js";import"./fillDefinitions-DGSfGEXn.js";import"./CartesianChart-iSHm5RHX.js";import"./chartDataContext-D9ShQNMg.js";import"./CategoricalChart-C8PvlCxG.js";import"./CartesianAxis-CHl4tfY-.js";import"./Layer-M6kMUG6w.js";import"./Text-BknqEn0V.js";import"./ZIndexLayer-Rtkmg0Yb.js";import"./Label-BvBllC7r.js";import"./types-DNmG5TS0.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./dataEntryStyles-DfMS6ADY.js";import"./Rectangle-DQxg9vA4.js";import"./useAnimationId-CKCGrFC0.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-3KB1XQzG.js";import"./tooltipContext-CB6iTbjd.js";import"./ErrorBarContext-DQd0vqSi.js";import"./activeStyles-DySUV1cl.js";import"./SetGraphicalItem-BqtR8YcA.js";import"./getZIndexFromUnknown-t7mTLH2v.js";import"./useEffectiveDataKey-CeHVfck6.js";import"./useZoomAwareAnimation-W4jMN9uI.js";import"./omit-95wIPC_j.js";import"./isArguments-Chy6z13Y.js";const st={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},pt=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
}`,...(o=(i=e.parameters)==null?void 0:i.docs)==null?void 0:o.source}}};export{e as WithBrushAndOnDragEnd,pt as __namedExportsOrder,st as default};
