import{R as t}from"./iframe-BtJt4our.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-CnSe_5jk.js";import{B as p}from"./BarChart-oxr8S5K-.js";import{X as l}from"./XAxis-Cj4flwiW.js";import{Y as h}from"./YAxis-BjUAualo.js";import{B as x}from"./Brush-By4xfKGE.js";import{B as c}from"./Bar-DN7IFoU_.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-PyxNW1eH.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-DEo4jN-X.js";import"./index-DB9ZmJxt.js";import"./index-DMs1urvs.js";import"./RechartsWrapper-D-XzwAxn.js";import"./axisSelectors-BYozEhWd.js";import"./polarAxisSelectors-68NMU0e0.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-C52VdYLs.js";import"./index-CwlQ9Gwi.js";import"./index-DwKh4NHq.js";import"./renderedTicksSlice-DqIhkxIT.js";import"./index-BJFLQaGc.js";import"./fillDefinitions-BBoWknUI.js";import"./CartesianChart-BuwSyikS.js";import"./chartDataContext-DK2bnUX_.js";import"./CategoricalChart-CqJYAys7.js";import"./CartesianAxis-WDBMpXkL.js";import"./Layer-BMwMRa-6.js";import"./Text-gx4ATcmq.js";import"./ZIndexLayer-DO17hReO.js";import"./Label-C9sw7ilR.js";import"./types-BuUAZwO7.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./dataEntryStyles-DURJlRUN.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-QmWPneC_.js";import"./useAnimationId-CbsIDU41.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BDgL5gJi.js";import"./tooltipContext-Q6Yo8FyG.js";import"./ErrorBarContext-VvqjBw1u.js";import"./activeStyles-ZcCoRK7M.js";import"./SetGraphicalItem-DVtO0v3B.js";import"./getZIndexFromUnknown-BQ6Iiks5.js";import"./useEffectiveDataKey-B_tV3pjU.js";import"./useZoomAwareAnimation-C9GJPFpm.js";import"./omit-DridRoX1.js";import"./isArguments-D_mRQkS-.js";const lt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},ht=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
