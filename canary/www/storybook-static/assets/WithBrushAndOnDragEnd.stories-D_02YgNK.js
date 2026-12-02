import{R as t}from"./iframe-BaYJx1MN.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-C_8TXGGF.js";import{B as p}from"./BarChart-CowZcd56.js";import{X as l}from"./XAxis-Cc-C8TEq.js";import{Y as h}from"./YAxis-C1N7zIs2.js";import{B as x}from"./Brush-AVK5YZkz.js";import{B as c}from"./Bar-CLDliiIr.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-4h9DXR8m.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-DSG5goBG.js";import"./index-BDXd3Fph.js";import"./index-BP5AlJBz.js";import"./RechartsWrapper-CIAYeDMC.js";import"./axisSelectors-DgZOqvvO.js";import"./polarAxisSelectors-Bg2SOjeJ.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-D3YKohUA.js";import"./index-6NR78tZR.js";import"./index-4nzt0tdo.js";import"./renderedTicksSlice-BYr-OZk1.js";import"./index-P_yhpUNR.js";import"./fillDefinitions-Ahp2Bd22.js";import"./CartesianChart-GMxhAJoC.js";import"./chartDataContext-DTIIYxs6.js";import"./CategoricalChart-DlQd5OFG.js";import"./CartesianAxis-CpFMre2R.js";import"./Layer-_O9Bp6nY.js";import"./Text-DqWSOCFS.js";import"./ZIndexLayer-B5ECna8q.js";import"./Label-iorzfIP_.js";import"./types-lsSlN2qx.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./dataEntryStyles-DetW9Iov.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-BtvqD-nw.js";import"./useAnimationId-CxgSBn0H.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DhWrFlLr.js";import"./tooltipContext-DqLSRZs3.js";import"./ErrorBarContext-BoikVv-J.js";import"./activeStyles-Chc45t2_.js";import"./SetGraphicalItem-DJvoUFS4.js";import"./getZIndexFromUnknown-DA6g0LOc.js";import"./useEffectiveDataKey-cYwL_QdQ.js";import"./useZoomAwareAnimation-CqMhKY1Q.js";import"./omit-B28JCDtY.js";import"./isArguments-D_mRQkS-.js";const lt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},ht=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
