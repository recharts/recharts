import{R as t}from"./iframe-D_xwhJzd.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-Ml2sXxYI.js";import{B as p}from"./BarChart-CkqwJI2h.js";import{X as l}from"./XAxis-DJ2j8wc6.js";import{Y as h}from"./YAxis-BlylEHsc.js";import{B as x}from"./Brush-svY5Q6Wb.js";import{B as c}from"./Bar-C7F6QBE9.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Cy1AR6N7.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-zjbI3I_d.js";import"./index-DF7njhfL.js";import"./index-ChbpWzcJ.js";import"./RechartsWrapper-Xb-iTo0V.js";import"./axisSelectors-DBQKGx0e.js";import"./polarAxisSelectors-DLEEf3Ov.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-CJO0VnDb.js";import"./index-4guEvfL3.js";import"./renderedTicksSlice-A4YODRGJ.js";import"./index-D83UqydG.js";import"./fillDefinitions-CfL5MHbr.js";import"./CartesianChart-CLqxz7cY.js";import"./chartDataContext-2rYW_uzN.js";import"./CategoricalChart-CBiA3Cr0.js";import"./CartesianAxis-BTIV8mMa.js";import"./tags-1ets24TJ.js";import"./Layer-CqN2o7Ll.js";import"./Text-DhsVUAgr.js";import"./ZIndexLayer-Dtr-4hTx.js";import"./Label-BrUGeWUJ.js";import"./types-BLT8LD7A.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./zoomAnimationRegistry-CtgwYyWb.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-WEzBXRAe.js";import"./Rectangle-DnWrhP4F.js";import"./useAnimationId-CgLdiVlg.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CPkJ6ndH.js";import"./tooltipContext-C5LmOhXF.js";import"./ErrorBarContext-Dg7Uvc1r.js";import"./activeRowSelectors-C-lw6zt6.js";import"./activeStyles-CvmS7B6P.js";import"./SetGraphicalItem-C3UNZxN3.js";import"./getZIndexFromUnknown-CLJO1C9B.js";import"./useEffectiveDataKey-Ducxumi9.js";const lt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},ht=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
