import{R as t}from"./iframe-DKMGBKFl.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-BlsZgMjd.js";import{B as p}from"./BarChart-D2XB4J3W.js";import{X as l}from"./XAxis-CbnGG0uC.js";import{Y as h}from"./YAxis-BMnDLHpm.js";import{B as x}from"./Brush-BXoO2sJG.js";import{B as c}from"./Bar-BHix-N7e.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-7WGD5vlO.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-vVkjFjVU.js";import"./index-ClYYZqn9.js";import"./index-Bl8xjZrp.js";import"./RechartsWrapper-BTrG7XLY.js";import"./axisSelectors-DgrAEGTT.js";import"./polarAxisSelectors-CpJD2XBZ.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-B6HtGRqq.js";import"./index-DQUAPoms.js";import"./index-B9D8XdW9.js";import"./renderedTicksSlice-BQmA5qmF.js";import"./index-Cb6FffXQ.js";import"./fillDefinitions-CbZK-S98.js";import"./CartesianChart-CXzFcM0C.js";import"./chartDataContext-Bc53rWs8.js";import"./CategoricalChart-Bvwv-0Kj.js";import"./CartesianAxis-hIIWFBkG.js";import"./Layer-D1WZwaEv.js";import"./Text-PGrFxuVK.js";import"./ZIndexLayer-Baet8OZ8.js";import"./Label-DUyF6m7m.js";import"./types-Ctzc-WQt.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./dataEntryStyles-WNo3rvZC.js";import"./Rectangle-GO8PmSBd.js";import"./useAnimationId-1o6HbQyU.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DTY9OunA.js";import"./tooltipContext-BOVrvtBS.js";import"./ErrorBarContext-DuvEDzOG.js";import"./activeStyles-ChlP-lQM.js";import"./SetGraphicalItem-D9WLFsyE.js";import"./getZIndexFromUnknown-YZLXI-4u.js";import"./useEffectiveDataKey-CkEaZ-Lo.js";import"./useZoomAwareAnimation-CuOdJ8ww.js";import"./omit-FEyZAVmX.js";import"./isArguments-D_mRQkS-.js";const pt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},lt=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
