import{R as t}from"./iframe-YRojpZqR.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-C20P4L2e.js";import{B as p}from"./BarChart-D-ZoiX22.js";import{X as l}from"./XAxis-DI0j-jOY.js";import{Y as h}from"./YAxis-zW7gn8JR.js";import{B as x}from"./Brush-C5Zu6phk.js";import{B as c}from"./Bar-C0T0Fun6.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-62OOc4tm.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-DbPOJJUV.js";import"./index-LE_G74Dm.js";import"./index-DMtkOqsZ.js";import"./RechartsWrapper-D6B26lYu.js";import"./axisSelectors-DV1nqNCS.js";import"./polarAxisSelectors-BB7oyKCT.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-DzwK9z8g.js";import"./index-C1EpU2z9.js";import"./renderedTicksSlice-Cq7MKuhQ.js";import"./index-BzNY-Tqq.js";import"./fillDefinitions-CCPPDIrh.js";import"./CartesianChart-DnGBX6H5.js";import"./chartDataContext-CU9qSJKX.js";import"./CategoricalChart-Cu4HRQIR.js";import"./CartesianAxis-D8D1leHC.js";import"./tags-1ets24TJ.js";import"./Layer-Ddt4mTvE.js";import"./Text-Cm_kI-Yz.js";import"./ZIndexLayer-Cb1Gwljt.js";import"./Label-DiiYbg1x.js";import"./types-B9Giey3p.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-D8J8GxMT.js";import"./Rectangle-A3JtGdaI.js";import"./useAnimationId-lGFMVgfQ.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DADG7K7-.js";import"./tooltipContext-4hZiDydB.js";import"./ErrorBarContext-CjDlL4FN.js";import"./activeStyles-sHrhIgSt.js";import"./SetGraphicalItem-Blmfronm.js";import"./getZIndexFromUnknown-D6pjvrt8.js";import"./useEffectiveDataKey-Ce-kydxo.js";const mt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},st=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
}`,...(o=(i=e.parameters)==null?void 0:i.docs)==null?void 0:o.source}}};export{e as WithBrushAndOnDragEnd,st as __namedExportsOrder,mt as default};
