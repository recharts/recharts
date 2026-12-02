import{R as t}from"./iframe-DnN01vHc.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-D3gpD6xF.js";import{B as p}from"./BarChart-BrhgLsm1.js";import{X as l}from"./XAxis-CcvuoObq.js";import{Y as h}from"./YAxis-zYcGWT-X.js";import{B as x}from"./Brush-CVKBs85X.js";import{B as c}from"./Bar-DejjteDi.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-2-1xizbL.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-CBFVjLl1.js";import"./index-CRLHPUw_.js";import"./index-WyVMRx0Y.js";import"./RechartsWrapper-BbuTxQX8.js";import"./axisSelectors-DpQnCAUq.js";import"./polarAxisSelectors-zoqiljhg.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-ybp5vOgC.js";import"./index-Bnm2rnhY.js";import"./index-xOGwNEHP.js";import"./renderedTicksSlice-BvHNMF1d.js";import"./index-DLIDaOxd.js";import"./fillDefinitions-C0LRStqN.js";import"./CartesianChart-CHcM0AC2.js";import"./chartDataContext-D4VkcqMK.js";import"./CategoricalChart-CQNXG4-L.js";import"./CartesianAxis-kYj2IwRr.js";import"./Layer-fXjnh_Ub.js";import"./Text-BPiyzv8j.js";import"./ZIndexLayer-Ds3u7zzC.js";import"./Label-COanspfY.js";import"./types-Bvjo7pxI.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./dataEntryStyles-BhtlkZv_.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-DZFKJuZO.js";import"./useAnimationId-C-g0fPcj.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-D91j7FjT.js";import"./tooltipContext-qc4TfArn.js";import"./ErrorBarContext-F5L9pXiP.js";import"./activeStyles-BXhwpEv0.js";import"./SetGraphicalItem-CMH2Wye7.js";import"./getZIndexFromUnknown-DMjh8gq5.js";import"./useEffectiveDataKey-CksSMp8A.js";import"./useZoomAwareAnimation-DqDXUaqz.js";import"./omit-Cf5wMpYF.js";import"./isArguments-D_mRQkS-.js";const lt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},ht=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
