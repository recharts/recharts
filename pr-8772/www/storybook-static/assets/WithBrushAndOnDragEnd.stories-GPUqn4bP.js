import{R as t}from"./iframe-BAEdY-UB.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-CEDOkPPZ.js";import{B as p}from"./BarChart-PT41cM2M.js";import{X as l}from"./XAxis-C9ZwEMKN.js";import{Y as h}from"./YAxis-DX4pgh1O.js";import{B as x}from"./Brush-Bl6yDmLl.js";import{B as c}from"./Bar-DIb1M4VG.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-20xA80er.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-I56mrx0Y.js";import"./index-C-VClllc.js";import"./index-Dkxh3UPc.js";import"./RechartsWrapper-B28CHJLe.js";import"./axisSelectors-CbO8QMxl.js";import"./polarAxisSelectors-BzYcvrR9.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-DK2LWjxp.js";import"./index-DCFln26a.js";import"./renderedTicksSlice-DsHYbH00.js";import"./index-DFgTYTsf.js";import"./fillDefinitions-_YsnRtdK.js";import"./CartesianChart-DuCkXIFL.js";import"./chartDataContext-BX2fpsZF.js";import"./CategoricalChart-1APGZb1y.js";import"./CartesianAxis-CobFRwgc.js";import"./tags-1ets24TJ.js";import"./Layer-VosZ5swt.js";import"./Text-uykBUvNg.js";import"./ZIndexLayer-bmBFPXSo.js";import"./Label-GMmpwBsH.js";import"./types-IWSV7bPH.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./zoomAnimationRegistry-CkEfY7eA.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-C4CCoXBA.js";import"./Rectangle-BC_VxA2e.js";import"./useAnimationId-Dc2-r9ta.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-W58So4Bm.js";import"./tooltipContext-C1h08hKe.js";import"./ErrorBarContext-o8ks4Ty_.js";import"./activeStyles-DMH_0hNp.js";import"./SetGraphicalItem-Dg7NWyxH.js";import"./getZIndexFromUnknown-BJKehuX_.js";import"./useEffectiveDataKey-C0A5jIIW.js";const pt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},lt=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
