import{R as t}from"./iframe-SyaU68yF.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-CtNrcv30.js";import{B as p}from"./BarChart-DBrthORU.js";import{X as l}from"./XAxis-CLZvhB6l.js";import{Y as h}from"./YAxis-d41tlXcG.js";import{B as x}from"./Brush-B5GVZwbp.js";import{B as c}from"./Bar-CrjydfXN.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DYYilsNf.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-nqqMFDeZ.js";import"./index-lQ9q5kLV.js";import"./index-DFqMgF5o.js";import"./RechartsWrapper-DPkCh3vb.js";import"./axisSelectors-ByZTXujw.js";import"./polarAxisSelectors-Cz3KeMLo.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-ClxiSEd_.js";import"./index-Br2H4P_V.js";import"./index-B1y26Eso.js";import"./renderedTicksSlice-EYL9Ghnn.js";import"./index-CzPF9jRb.js";import"./fillDefinitions-1PXV3F2C.js";import"./CartesianChart-BiMwy-Vl.js";import"./chartDataContext-Dh0kMZfM.js";import"./CategoricalChart-C747QVri.js";import"./CartesianAxis-D3oS1Rpw.js";import"./Layer-D8iz9DIZ.js";import"./Text-Cmeu-ARR.js";import"./ZIndexLayer-BUXhgq2j.js";import"./Label-BPPfrLQK.js";import"./types-jx6leKxW.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./dataEntryStyles-DKZoePGl.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-Bz_YR18k.js";import"./useAnimationId-CWdFf4Aj.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CsRWPNO5.js";import"./tooltipContext-BKzjBlXL.js";import"./ErrorBarContext-BBt92v7D.js";import"./activeStyles-C0ZUBH63.js";import"./SetGraphicalItem-BMNCtgNE.js";import"./getZIndexFromUnknown-CE9NaYq6.js";import"./useEffectiveDataKey-CkNkDFTM.js";import"./useZoomAwareAnimation-D_zuSfcx.js";import"./omit-D7IiCMv0.js";import"./isArguments-D_mRQkS-.js";const lt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},ht=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
