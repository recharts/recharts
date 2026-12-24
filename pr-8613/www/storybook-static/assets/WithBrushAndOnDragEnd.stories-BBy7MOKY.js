import{R as t}from"./iframe-WHuGg4QS.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-D_tiV5-q.js";import{B as p}from"./BarChart-DwD8AEi4.js";import{X as l}from"./XAxis-BP9aWlR5.js";import{Y as h}from"./YAxis-5fPQZa04.js";import{B as x}from"./Brush-LxluXIuC.js";import{B as c}from"./Bar-BBb5DKZB.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-C_XtR5Fr.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-BlbjF4vA.js";import"./index-DIgoQJns.js";import"./index-C_-PsupT.js";import"./RechartsWrapper-66mheBVT.js";import"./axisSelectors-DR0ruiCM.js";import"./polarAxisSelectors-CsReARWv.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-DchZkuYb.js";import"./index-tCeSwZ6b.js";import"./renderedTicksSlice-B3f4i-om.js";import"./index-Biqn7XbZ.js";import"./fillDefinitions-NNrE-bMk.js";import"./CartesianChart-DQ9Vbg-y.js";import"./chartDataContext-D9Re66ut.js";import"./CategoricalChart-C8vhlpJ5.js";import"./CartesianAxis-DSG24zdT.js";import"./tags-1ets24TJ.js";import"./Layer-wrJxqWuL.js";import"./Text-CSLmthBY.js";import"./ZIndexLayer-aR06lx_A.js";import"./Label-5zU7Azc_.js";import"./types-Dbzjnqxx.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-Y8LDjCDH.js";import"./Rectangle-CCk99vxU.js";import"./useAnimationId-CLVDFogi.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DVaixMwW.js";import"./tooltipContext-Cqjo7rCl.js";import"./ErrorBarContext-Ba8M9mAz.js";import"./activeStyles-Ch2bUICg.js";import"./SetGraphicalItem-FS42cE3p.js";import"./getZIndexFromUnknown-CBxLsjwv.js";import"./useEffectiveDataKey-JsGbYMSw.js";const mt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},st=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
