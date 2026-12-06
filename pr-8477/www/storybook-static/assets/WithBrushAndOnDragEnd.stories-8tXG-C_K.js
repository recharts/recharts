import{R as t}from"./iframe-BAFUS_wY.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-QND-G94E.js";import{B as p}from"./BarChart-DD27CLik.js";import{X as l}from"./XAxis-DjSAi5Zm.js";import{Y as h}from"./YAxis-VsVHOzgl.js";import{B as x}from"./Brush-DasjrPyL.js";import{B as c}from"./Bar-B3Y28ycJ.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-C2-8ZxPn.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-DLOG9G-B.js";import"./index-BkgM7F0J.js";import"./index-BeynaIMj.js";import"./RechartsWrapper-BndIalUN.js";import"./axisSelectors-C4qKTFyt.js";import"./polarAxisSelectors-DBD__i7_.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-B0xn4Vh7.js";import"./index-B0p6ovJJ.js";import"./index-DrpEaFPc.js";import"./renderedTicksSlice-Cf_ikFDr.js";import"./index-BPLyBFsH.js";import"./fillDefinitions-D_g28KAH.js";import"./CartesianChart-BnIlSx62.js";import"./chartDataContext-rPbmsiMB.js";import"./CategoricalChart-BJZzE8UQ.js";import"./CartesianAxis-DZItNzMD.js";import"./Layer-B7K3XGPN.js";import"./Text-CGQ7RtGW.js";import"./ZIndexLayer-DL8i5Z4S.js";import"./Label-mgzxH2ee.js";import"./types-CjnTzCkV.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./dataEntryStyles-6Hj-cOnp.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-6OgNeWw3.js";import"./useAnimationId-BPrpuoVM.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-B6G3x3nE.js";import"./tooltipContext-ObZWaZW5.js";import"./ErrorBarContext-BtQiw6D0.js";import"./activeStyles-BsQLe82X.js";import"./SetGraphicalItem-DSTcatri.js";import"./getZIndexFromUnknown-kr3PlyX-.js";import"./useEffectiveDataKey-Dr1hm28L.js";import"./useZoomAwareAnimation-DCmaTrGd.js";import"./omit-B9Fu1Zka.js";import"./isArguments-D_mRQkS-.js";const lt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},ht=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
